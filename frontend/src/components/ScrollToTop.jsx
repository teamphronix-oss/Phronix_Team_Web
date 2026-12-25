import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Opens every page at the top. Opening or closing a project only changes the
// hash on /downloads, so that keeps your place.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lastPathname = useRef(null);

  useEffect(() => {
    const samePage = lastPathname.current === pathname;
    lastPathname.current = pathname;
    if (samePage && (!hash || pathname === "/downloads")) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
