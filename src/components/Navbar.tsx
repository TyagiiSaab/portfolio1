import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site } from "../data/site";
import { useMotion } from "../hooks/useMotion";
import { useTheme } from "../hooks/useTheme";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MotionIcon({ off }: { off: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12h4l2.5-6 4.5 12 2.5-6H22" />
      {off && <path d="M4 20 20 4" />}
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();
  const { motion, setMotion } = useMotion();
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <header className={`nav${scrolled ? " nav-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-brand" aria-label={`${site.name} — home`}>
          <span className="nav-mark" aria-hidden="true">
            {site.shortName}
          </span>
          <span className="nav-name">{site.name}</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          <ul>
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `nav-link${isActive ? " nav-link-active" : ""}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn btn-primary nav-cta">
            Let&rsquo;s Talk
          </Link>
          <button
            type="button"
            className={`theme-toggle motion-toggle${motion ? "" : " is-off"}`}
            onClick={() => setMotion(!motion)}
            aria-label={motion ? "Turn animations off" : "Turn animations on"}
            aria-pressed={motion}
            title={
              motion
                ? "Animations on — click to turn off"
                : "Animations off — click to turn on"
            }
          >
            <MotionIcon off={!motion} />
          </button>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            aria-pressed={theme === "light"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className={`nav-burger${open ? " open" : ""}`}>
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="mobile-menu" className={`nav-mobile${open ? " open" : ""}`}>
        <nav aria-label="Mobile">
          <ul>
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  tabIndex={open ? 0 : -1}
                  onClick={close}
                  className={({ isActive }) =>
                    `nav-mobile-link${isActive ? " nav-link-active" : ""}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            tabIndex={open ? 0 : -1}
            onClick={close}
            className="btn btn-primary nav-mobile-cta"
          >
            Let&rsquo;s Talk
          </Link>
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={toggle}
            className="btn btn-ghost nav-mobile-theme"
            aria-pressed={theme === "light"}
          >
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => setMotion(!motion)}
            className="btn btn-ghost nav-mobile-theme"
            aria-pressed={motion}
          >
            Animations: {motion ? "On" : "Off"}
          </button>
        </nav>
      </div>
    </header>
  );
}
