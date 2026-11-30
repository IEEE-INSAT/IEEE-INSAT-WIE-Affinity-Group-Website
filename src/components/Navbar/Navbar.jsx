import React, { useEffect, useState } from "react";
import logoPlum from "../../assets/logo-plum.png";
import logoWhite from "../../assets/logo-white.png";
import sbLogo from "../../assets/ieee-insat-sb.png";
import Icon from "../Icon/Icon";
import "./Navbar.css";

const LINKS = [
  { id: "about", label: "About" },
  { id: "activities", label: "What we do" },
  { id: "events", label: "Events" },
  { id: "moments", label: "Gallery" },
  { id: "team", label: "Board" },
];

const DARK = ["home", "events", "team"];

// little sparkles twinkling around the logos
const SPARKS = [
  { x: "-6%", y: "8%", s: 10, d: "0s" },
  { x: "38%", y: "-14%", s: 8, d: "0.7s" },
  { x: "46%", y: "92%", s: 7, d: "1.4s" },
  { x: "62%", y: "-6%", s: 9, d: "2.1s" },
  { x: "101%", y: "70%", s: 8, d: "1s" },
  { x: "92%", y: "-12%", s: 6, d: "2.6s" },
];

const Spark = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M12 0c.6 5.6 6.4 11.4 12 12-5.6.6-11.4 6.4-12 12-.6-5.6-6.4-11.4-12-12C5.6 11.4 11.4 5.6 12 0z" fill="currentColor" />
  </svg>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40px 0px -85% 0px" }
    );
    ["home", ...LINKS.map((l) => l.id), "join"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const dark = DARK.includes(active) && !open;
  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""} ${dark ? "nav--dark" : ""} ${open ? "nav--open" : ""}`}>
      <div className="nav__bar">
        <a href="#home" className="nav__brand" onClick={close} aria-label="IEEE WIE INSAT home">
          <img className="nav__wie" src={dark ? logoWhite : logoPlum} alt="IEEE Women in Engineering, INSAT" />
          <span className="nav__sep" aria-hidden="true" />
          <img className="nav__sb" src={sbLogo} alt="IEEE INSAT Student Branch" />
          {SPARKS.map((p, i) => (
            <span
              key={i}
              className="nav__spark"
              style={{ left: p.x, top: p.y, animationDelay: p.d }}
              aria-hidden="true"
            >
              <Spark size={p.s} />
            </span>
          ))}
        </a>

        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "is-active" : ""}
              onClick={close}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          className="nav__burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Icon name="close" size={22} /> : <span className="nav__lines" />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
