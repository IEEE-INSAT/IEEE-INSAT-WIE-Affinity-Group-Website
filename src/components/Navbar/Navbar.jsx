import React, { useEffect, useState } from "react";
import markPlum from "../../assets/mark-plum.png";
import markWhite from "../../assets/mark-white.png";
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
        <a href="#home" className="nav__brand" onClick={close} aria-label="WIE INSAT home">
          <img src={dark ? markWhite : markPlum} alt="" />
          <span>
            WIE <b>INSAT</b>
          </span>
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

        <a href="#join" className="btn btn--primary nav__cta" onClick={close}>
          Join us
        </a>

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
