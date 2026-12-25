import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import StartProjectButton from "./StartProjectButton";
import siteConfig from "../data/siteConfig";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  {
    label: "Our work",
    children: [
      { to: "/downloads", label: "Client projects" },
      { to: "/ongoing-projects", label: "Latest work" },
      { to: "/projects", label: "Student projects" },
    ],
  },
  { to: "/clients", label: "Reviews" },
  {
    label: "Company",
    children: [
      { to: "/team", label: "About and team" },
      { to: "/careers", label: "Careers" },
    ],
  },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const headerRef = useRef(null);
  const { pathname } = useLocation();

  const closeAll = () => {
    setMenuOpen(false);
    setOpenGroup(null);
  };

  useEffect(closeAll, [pathname]);

  useEffect(() => {
    if (!menuOpen && !openGroup) return undefined;

    const onKeyDown = (e) => e.key === "Escape" && closeAll();
    const onPointerDown = (e) => !headerRef.current?.contains(e.target) && closeAll();
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, openGroup]);

  // Clicking the link for the page you are already on takes you back to its top.
  const handleClick = (to) => {
    closeAll();
    if (to === pathname) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderLink = ({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => `navbar__link ${isActive ? "navbar__link--active" : ""}`}
      onClick={() => handleClick(to)}
    >
      {label}
    </NavLink>
  );

  return (
    <header className="navbar" ref={headerRef}>
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__logo" aria-label="Phronix home" onClick={() => handleClick("/")}>
          <span className="phoenix-mark" aria-hidden="true" />
          <span>{siteConfig.companyName}</span>
        </NavLink>

        <ThemeToggle />

        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav id="site-menu" className={`navbar__menu ${menuOpen ? "navbar__menu--open" : ""}`} aria-label="Main">
          {links.map((link) =>
            link.children ? (
              <div className="navbar__group" key={link.label}>
                <button
                  type="button"
                  className={`navbar__link ${
                    link.children.some((c) => c.to === pathname) ? "navbar__link--active" : ""
                  }`}
                  aria-expanded={openGroup === link.label}
                  onClick={() => setOpenGroup((g) => (g === link.label ? null : link.label))}
                >
                  {link.label} <ChevronDown size={15} />
                </button>
                {openGroup === link.label && (
                  <div className="navbar__dropdown">{link.children.map(renderLink)}</div>
                )}
              </div>
            ) : (
              renderLink(link)
            )
          )}
          <StartProjectButton className="btn btn--gold btn--sm navbar__cta" onOpen={closeAll} />
        </nav>
      </div>
    </header>
  );
}
