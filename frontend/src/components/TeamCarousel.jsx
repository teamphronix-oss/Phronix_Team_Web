import { useEffect, useRef, useState } from "react";
import { sizedImage } from "../utils/images";
import siteConfig from "../data/siteConfig";

// Returns a safe LinkedIn profile link, or "" when what was typed in the admin
// panel can't be one (misspelled site, missing "/in/"), so a card never opens a
// broken page. Also adds a missing "https://".
function linkedInUrl(value) {
  const trimmed = (value || "").trim();
  if (!trimmed) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const isLinkedIn = /(^|\.)linkedin\.com$/i.test(url.hostname);
    return isLinkedIn && /^\/(in|company)\/[^/]+/i.test(url.pathname) ? url.href : "";
  } catch {
    return "";
  }
}

export default function TeamCarousel() {
  const [team, setTeam] = useState([]);

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    async function loadTeam() {
      try {
        const res = await fetch(`${siteConfig.apiBaseUrl}/team`);

        if (!res.ok) {
          throw new Error(`Failed to load team: ${res.status}`);
        }

        const data = await res.json();
        setTeam(data.team || []);
      } catch (error) {
        console.error("Failed to load team:", error);
        setTeam([]);
        setFailed(true);
      }
    }

    loadTeam();
  }, []);

  useEffect(() => {
    if (!team.length) return;

    const track = trackRef.current;
    const container = containerRef.current;

    if (!track || !container) return;

    const singleSetWidth = track.scrollWidth / 3;
    const speed = 0.55;

    let prevActive = null;

    const step = () => {
      if (!pausedRef.current) {
        posRef.current -= speed;

        if (Math.abs(posRef.current) >= singleSetWidth) {
          posRef.current += singleSetWidth;
        }

        track.style.transform =
          `translateX(${posRef.current}px)`;
      }

      const containerRect = container.getBoundingClientRect();
      const containerCenter =
        containerRect.left + containerRect.width / 2;

      let closestIndex = null;
      let closestDist = Infinity;

      const cards = track.children;

      for (let i = 0; i < cards.length; i++) {
        const rect = cards[i].getBoundingClientRect();

        const dist = Math.abs(
          rect.left + rect.width / 2 - containerCenter
        );

        if (dist < closestDist) {
          closestDist = dist;
          closestIndex = i;
        }
      }

      if (closestIndex !== prevActive) {
        if (
          prevActive !== null &&
          cards[prevActive]
        ) {
          cards[prevActive].classList.remove(
            "team-carousel__card--active"
          );
        }

        if (cards[closestIndex]) {
          cards[closestIndex].classList.add(
            "team-carousel__card--active"
          );
        }

        prevActive = closestIndex;
      }

      rafRef.current =
        requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [team]);

  if (!team.length) {
    return failed ? (
      <p className="empty-state">We couldn't load the team right now. Please refresh the page.</p>
    ) : null;
  }

  const LOOP_TEAM = [...team, ...team, ...team];

  return (
    <div
      className="team-carousel"
      ref={containerRef}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      <div
        className="team-carousel__track"
        ref={trackRef}
      >
        {LOOP_TEAM.map((member, i) => {
          const profileUrl = linkedInUrl(member.linkedin);

          const cardContent = (
            <>
              <img
                src={sizedImage(member.image, 600)}
                alt={member.name}
                className="team-carousel__img"
              />

              <div className="team-carousel__overlay">
                <strong>{member.name}</strong>
                <span>{member.role}</span>
              </div>
            </>
          );

          if (profileUrl) {
            return (
              <a
                className="team-carousel__card"
                key={`${member.id}-${i}`}
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
              >
                {cardContent}
              </a>
            );
          }

          return (
            <div
              className="team-carousel__card"
              key={`${member.id}-${i}`}
            >
              {cardContent}
            </div>
          );
        })}
      </div>
    </div>
  );
}