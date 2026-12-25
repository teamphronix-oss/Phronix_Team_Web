import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Marks the page body with where the visitor is, for the CSS to use.
// `at-hero`: at the top of Home, where the hero has the main button.
// `fabs-hidden`: scrolling down. On phones the chat and back-to-top buttons step
// aside then, because they would cover what is being read. WhatsApp always stays.
export default function useScrollState() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    let lastY = window.scrollY;
    const { classList } = document.body;

    const update = () => {
      const y = window.scrollY;
      classList.toggle("at-hero", pathname === "/" && y < 320);
      if (Math.abs(y - lastY) < 8) return;
      classList.toggle("fabs-hidden", y > lastY && y > 120);
      lastY = y;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      classList.remove("at-hero", "fabs-hidden");
    };
  }, [pathname]);
}
