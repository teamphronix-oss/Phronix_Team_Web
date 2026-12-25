import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

const SHOW_AFTER = 600;

// The ring around the arrow fills up as you move down the page.
export default function BackToTopButton() {
  const buttonRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const progress = Math.min(1, window.scrollY / Math.max(1, scrollHeight - clientHeight));
      buttonRef.current.style.setProperty("--progress", `${progress * 360}deg`);
      setIsVisible(window.scrollY > SHOW_AFTER);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleClick = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`top-fab ${isVisible ? "is-visible" : ""}`}
      aria-label="Back to top"
      onClick={handleClick}
    >
      <ArrowUp size={22} />
    </button>
  );
}
