import { useEffect, useState } from "react";

const KEY = "theme";
const BAR_COLOR = { dark: "#130e0c", light: "#ffffff" };

// Dark is the default. index.html applies a saved choice before the page
// paints, so this only has to read what is already on <html>.
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", BAR_COLOR[theme]);
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Private browsing can block storage. The switch still works for this visit.
    }
  };

  return { theme, toggle };
}
