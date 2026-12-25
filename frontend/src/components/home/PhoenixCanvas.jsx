import { useEffect, useRef, useState } from "react";
import createPhoenix from "./drawPhoenix";
import phoenixImage from "../../assets/phoenix/phoenix.webp";
import { holdSplash, pageShown } from "../../utils/splash";

const LABEL = "A phoenix with its wings raised, in flame colours";
const OPENING_SECONDS = 1.7;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// One canvas is kept for the whole visit, so coming back to the homepage shows
// the bird at once instead of loading and opening it again.
let shared;
function getPhoenix() {
  if (shared === undefined) {
    const canvas = document.createElement("canvas");
    const phoenix = createPhoenix(canvas);
    shared = phoenix && { canvas, ...phoenix, opened: 0 };
  }
  return shared;
}

// Moves a value to its target and slows into place without overshooting.
function glide(state, key, target, speed, dt) {
  const gap = state[key].at - target;
  const push = state[key].speed + speed * gap;
  const decay = Math.exp(-speed * dt);
  state[key].at = target + (gap + push * dt) * decay;
  state[key].speed = (state[key].speed - speed * push * dt) * decay;
  // Stop once what is left to move is well under a pixel.
  if (Math.abs(state[key].at - target) > 0.002 || Math.abs(state[key].speed) > 0.012) return true;
  state[key] = { at: target, speed: 0 };
  return false;
}

// The homepage phoenix. It raises its wings once when the page opens, then
// leans towards the cursor while light catches the facets nearby. Nothing runs
// while it is still, and people who ask for reduced motion get it at rest.
export default function PhoenixCanvas() {
  const ref = useRef(null);
  const [phoenix] = useState(getPhoenix);

  useEffect(() => {
    if (!phoenix) return undefined;
    const holder = ref.current;
    const area = holder.closest(".hero");
    const { canvas } = phoenix;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const still = () => ({ at: 0, speed: 0 });
    // x and y follow the cursor from -1 to 1, near fades the light in, and tail lags behind x.
    const state = { x: still(), y: still(), near: still(), tail: still() };
    const target = { x: 0, y: 0, near: 0 };
    let last = 0;
    let frame = 0;
    let mounted = true;

    holder.append(canvas);
    if (reduced.matches) phoenix.opened = 1;

    const draw = () => {
      const lowered = (1 - phoenix.opened) ** 4;
      const fade = clamp(phoenix.opened / 0.22, 0, 1);
      phoenix.draw({
        rise: lowered * 0.05,
        lower: lowered * 0.62,
        bank: state.x.at * 0.13,
        sway: state.tail.at * 0.55,
        light: [state.x.at * 470, state.y.at * 540],
        shine: state.near.at,
        visible: fade * fade * (3 - 2 * fade),
      });
    };

    const step = (now) => {
      const dt = last ? clamp((now - last) / 1000, 0.001, 0.034) : 0.016;
      last = now;
      const opening = phoenix.opened < 1;
      if (opening) phoenix.opened = Math.min(1, phoenix.opened + dt / OPENING_SECONDS);
      const moving = [
        glide(state, "x", target.x, 7, dt),
        glide(state, "y", target.y, 7, dt),
        glide(state, "near", target.near, 6, dt),
        glide(state, "tail", state.x.at, 4, dt),
      ].some(Boolean);
      draw();
      frame = opening || moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(step);
    };

    const onMove = (e) => {
      if (e.pointerType === "touch" || reduced.matches) return;
      const box = holder.getBoundingClientRect();
      target.x = clamp(((e.clientX - box.left) / box.width) * 2 - 1, -1, 1);
      target.y = clamp(((e.clientY - box.top) / box.height) * 2 - 1, -1, 1);
      target.near = 1;
      wake();
    };
    const onLeave = () => {
      Object.assign(target, { x: 0, y: 0, near: 0 });
      wake();
    };

    const sizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (!width || (width === canvas.width && height === canvas.height)) return;
      canvas.width = width;
      canvas.height = height;
      draw();
    });

    // The pictures arrive after the text, so the opening waits for them, and for
    // the splash screen to clear.
    holdSplash(phoenix.ready);
    Promise.all([phoenix.ready, pageShown])
      .then(() => {
        if (!mounted) return;
        sizeObserver.observe(canvas);
        draw();
        area.addEventListener("pointermove", onMove);
        area.addEventListener("pointerleave", onLeave);
        if (phoenix.opened < 1) wake();
      })
      .catch(() => {});

    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      canvas.remove();
    };
  }, [phoenix]);

  if (!phoenix) return <img className="hero__phoenix" src={phoenixImage} alt={LABEL} width="1000" height="1146" />;
  return <div ref={ref} className="hero__phoenix" role="img" aria-label={LABEL} />;
}
