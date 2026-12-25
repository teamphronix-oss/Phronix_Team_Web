// The splash screen. Its markup is in index.html, so it shows before this code
// has loaded. This waits for the page to be ready, then sends the logo to its
// place in the header while the page appears.
const LINE_TIME = 750; // ms. The line gets at least this long before the bird fills in.
const LONGEST_WAIT = 1000; // ms. Pictures and fonts are not waited for beyond this.
const HEAD_START = 280; // ms. The logo is past the headline before the page appears.

const root = document.documentElement;
const splash = document.getElementById("splash");
const isShowing = root.classList.contains("has-splash");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const play = (element, frames, options) => element.animate(frames, { fill: "forwards", ...options }).finished;

let announce;
// Resolves when the page starts to appear, so an opening animation is not
// played underneath the splash screen.
export const pageShown = new Promise((resolve) => {
  announce = resolve;
});

const needed = [];
// Keeps the splash screen up until the promise settles, within reason.
export function holdSplash(promise) {
  needed.push(promise.catch(() => {}));
}

if (isShowing) {
  // The name is shown in its own font, so it does not change shape on screen.
  const fonts = document.getElementById("fonts");
  const listed = new Promise((resolve) => (fonts.media === "all" ? resolve() : fonts.addEventListener("load", resolve)));
  holdSplash(listed.then(() => document.fonts.load('700 1em "Hanken Grotesk"')));
} else {
  splash?.remove();
  announce();
}

// Resolves on the first click, key press or scroll.
const nextInput = () =>
  new Promise((resolve) => {
    ["pointerdown", "keydown", "wheel"].forEach((type) => window.addEventListener(type, resolve, { once: true, passive: true }));
  });

async function moveLogoToHeader() {
  const skipped = nextInput();
  await Promise.race([Promise.all(needed), wait(LONGEST_WAIT), skipped]);

  const mark = splash.querySelector(".drawn-mark");
  if (!reducedMotion) {
    const elapsed = mark.getAnimations()[0]?.currentTime ?? 0;
    await Promise.race([wait(LINE_TIME - elapsed), skipped]);
  }
  splash.classList.add("splash--named");
  if (!reducedMotion) {
    const { strokeDashoffset, opacity } = getComputedStyle(mark);
    const filled = play(
      mark,
      [
        { strokeDashoffset, opacity, fillOpacity: 0, strokeOpacity: 1 },
        { strokeDashoffset: 0, opacity: 1, fillOpacity: 0.8, strokeOpacity: 1, offset: 0.7 },
        { strokeDashoffset: 0, opacity: 1, fillOpacity: 1, strokeOpacity: 0 },
      ],
      { duration: 420, easing: "ease-out" }
    );
    await Promise.race([filled.then(() => wait(60)), skipped]);
  }

  splash.style.pointerEvents = "none";
  const place = document.querySelector(".navbar__logo .phoenix-mark")?.getBoundingClientRect();
  if (reducedMotion || !place) {
    announce();
    await play(splash, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
    return;
  }

  const from = mark.getBoundingClientRect();
  const move = `translate(${place.left - from.left}px, ${place.top - from.top}px) scale(${place.height / from.height})`;
  const logo = splash.querySelector(".splash__logo");
  const landed = play(logo, [{ transform: "none" }, { transform: move }], { duration: 640, easing: "cubic-bezier(0.65, 0, 0.25, 1)" });
  await wait(HEAD_START);
  announce();
  const uncovered = play(splash.querySelector(".splash__cover"), [{ opacity: 1 }, { opacity: 0 }], { duration: 440, easing: "ease-out" });
  await Promise.all([landed, uncovered]);

  // A shrunk logo is a touch softer than the header's own, so blend into that.
  root.classList.add("splash-landed");
  await play(logo, [{ opacity: 1 }, { opacity: 0 }], { duration: 140 });
}

let isLifting = false;
export async function liftSplash() {
  if (!isShowing || isLifting) return;
  isLifting = true;
  try {
    await moveLogoToHeader();
  } finally {
    // Whatever happens above, the page is never left covered.
    announce();
    root.classList.remove("has-splash", "splash-landed");
    splash.remove();
  }
}
