import React, { useState } from "react";
import team from "../../data/team";
import Icon from "../Icon/Icon";
import useCarousel from "../../hooks/useCarousel";
import "./Team.css";

const pad = (n) => String(n).padStart(2, "0");
const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// the chair opens the carousel, in the middle
const START = Math.max(0, team.findIndex((m) => m.tier === 1));

const Portrait = ({ m }) => {
  const [ok, setOk] = useState(true);
  const src = `${process.env.PUBLIC_URL}/team/${m.slug}.jpg`;
  return ok ? (
    <img src={src} alt="" loading="lazy" draggable="false" onError={() => setOk(false)} />
  ) : (
    <span className="tm-placeholder" aria-hidden="true">
      <svg viewBox="0 0 120 150" className="tm-silhouette">
        <circle cx="60" cy="54" r="26" />
        <path d="M12 150c4-34 24-54 48-54s44 20 48 54z" />
      </svg>
      <span className="tm-initials">{initials(m.name)}</span>
    </span>
  );
};

// Coverflow: everyone has the same card size; the one in the middle is "lit"
// (in colour, pink glow), the others stay dark. It scrolls by itself, pauses on hover,
// and you can click a card, swipe, or use the arrows.
const Team = () => {
  const { index, setIndex, go, offset, handlers, wasSwipe } = useCarousel(team.length, START, 3800);

  return (
    <section id="team" className="section team" data-bg="dark">
      <span className="team__aurora team__aurora--1" aria-hidden="true" />
      <span className="team__aurora team__aurora--2" aria-hidden="true" />

      <div className="container">
        <div className="section-head section-head--center">
          <h2 className="h2 reveal" style={{ "--d": "0.08s" }}>
            The people <em>behind WIE INSAT</em>
          </h2>
          <p className="lead reveal" style={{ "--d": "0.16s" }}>
            Seven students, one purpose. The board turns on its own, or pick someone to bring them
            into the light.
          </p>
        </div>
      </div>

      <div className="tm-stage reveal" style={{ "--d": "0.1s" }} {...handlers} tabIndex={0} aria-label="Board carousel, use the arrow keys">
        {team.map((m, k) => {
          const off = offset(k);
          const abs = Math.abs(off);
          return (
            <div
              key={m.slug}
              className={`tm-card ${off === 0 ? "is-lit" : ""}`}
              style={{ "--off": off, "--abs": abs, zIndex: 20 - abs }}
              onClick={() => !wasSwipe() && setIndex(k)}
              aria-label={`${m.name}, ${m.role}`}
              aria-current={off === 0}
            >
              <Portrait m={m} />
              <span className="tm-glow" aria-hidden="true" />
              <span className="tm-tag">{m.tag}</span>

              {/* contact icons, stacked on the side of the card */}
              <span className="tm-links">
                {m.linkedin && (
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} title="LinkedIn" onClick={(e) => e.stopPropagation()} tabIndex={off === 0 ? 0 : -1}>
                    <Icon name="linkedin" size={16} />
                  </a>
                )}
                {m.phone && (
                  <a href={`tel:${m.phone.replace(/\s/g, "")}`} aria-label={`Call ${m.name}: ${m.phone}`} title={m.phone} onClick={(e) => e.stopPropagation()} tabIndex={off === 0 ? 0 : -1}>
                    <Icon name="phone" size={16} />
                  </a>
                )}
                {m.email && (
                  <a href={`mailto:${m.email}`} aria-label={`Email ${m.name}`} title={m.email} onClick={(e) => e.stopPropagation()} tabIndex={off === 0 ? 0 : -1}>
                    <Icon name="mail" size={16} />
                  </a>
                )}
              </span>

              <span className="tm-name">
                <b>{m.name}</b>
                <small>{m.role}</small>
              </span>
            </div>
          );
        })}
      </div>

      <div className="container">

        <div className="tm-controls">
          <button onClick={() => go(-1)} aria-label="Previous member">
            <Icon name="arrow" size={18} className="flip" />
          </button>
          <span className="tm-count">
            {pad(index + 1)} / {pad(team.length)}
          </span>
          <button onClick={() => go(1)} aria-label="Next member">
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Team;
