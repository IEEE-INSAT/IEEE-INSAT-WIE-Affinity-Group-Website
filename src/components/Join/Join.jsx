import React from "react";
import { all } from "../../data/photos";
import { SOCIALS } from "../Social/Social";
import Icon from "../Icon/Icon";
import "./Join.css";

const strip = all.slice(0, 12);

const Join = () => (
  <section id="join" className="section join" data-bg="light">
    <div className="container">
      <div className="join__panel reveal">
        <div className="join__photos" aria-hidden="true">
          <div className="join__photos-track">
            {[...strip, ...strip].map((p, i) => (
              <img key={i} src={p.src} alt="" loading="lazy" />
            ))}
          </div>
        </div>
        <span className="join__glow join__glow--1" aria-hidden="true" />
        <span className="join__glow join__glow--2" aria-hidden="true" />

        <div className="join__content">
          <h2 className="h2">
            Ready to empower <em>and be empowered?</em>
          </h2>
          <p>
            Curious about engineering, eager to lead, or simply looking for great people? There's
            a place for you at WIE INSAT. Recruitments, workshops and hackathons are announced on
            our pages first.
          </p>
          <div className="join__links">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path fill="currentColor" d={s.path} />
                </svg>
                {s.name}
                <Icon name="arrowUpRight" size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Join;
