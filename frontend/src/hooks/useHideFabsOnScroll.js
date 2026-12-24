import { useEffect } from "react";

// On phones the floating buttons (chat, WhatsApp, back to top) can sit on top
// of page content. They slide away while scrolling down and return on the way
// up. The class is only styled at phone widths, see layout.css.
export default function useHideFabsOnScroll() {
  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      document.body.classList.toggle("fabs-hidden", y > lastY && y > 120);
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("fabs-hidden");
    };
  }, []);
}
