import React from "react";
import logoPlum from "../../assets/logo-plum.png";
import Social from "../Social/Social";
import "./Footer.css";

const LINKS = [
  ["about", "About"],
  ["activities", "What we do"],
  ["events", "Events"],
  ["moments", "Gallery"],
  ["team", "Board"],
  ["join", "Join us"],
];

const Footer = () => (
  <footer className="footer">
    <div className="footer__top">
      <div className="footer__brand">
        <img src={logoPlum} alt="IEEE Women in Engineering, WIE Affinity Group, INSAT Student Branch" />
        <p>Empower with purpose, build with passion.</p>
      </div>

      <nav className="footer__nav" aria-label="Footer">
        <h4>Explore</h4>
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <div className="footer__social">
        <h4>Follow us</h4>
        <p>Never miss an event or a recruitment.</p>
        <Social />
      </div>
    </div>

    <div className="footer__bottom">
      <span>© {new Date().getFullYear()} IEEE WIE Affinity Group · INSAT Student Branch</span>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>
);

export default Footer;
