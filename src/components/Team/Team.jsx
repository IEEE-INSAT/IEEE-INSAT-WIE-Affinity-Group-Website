import React, { useEffect, useRef, useState } from "react";
import team from "../../data/team";
import Icon from "../Icon/Icon";
import prefersReducedMotion from "../../utils/reducedMotion";
import "./Team.css";

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const TILT = [-2.4, 1.8, -1.2, 2.2, -1.8, 1, 2.6];
const SPEED = 0.5; // px per frame when it drifts on its own
const STEP = 340; // px the arrow moves the strip
const COPIES = 4; // the strip is repeated so it fills wide screens and loops without a seam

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

// The board, like the events: a strip of portraits drifting sideways on its own,
// forever. Hover to pause (and read about someone), the arrow glides it forward.
const Team = () => {
  const trackRef = useRef(null);
  const st = useRef({ x: 0, target: null, paused: false });

  useEffect(() => {
    const track = trackRef.current;
    const s = st.current;
    const auto = !prefersReducedMotion();
    let raf = 0;
    const tick = () => {
      const period = track.scrollWidth / COPIES;
      if (s.target !== null) {
        const d = s.target - s.x;
        s.x += d * 0.09;
        if (Math.abs(d) < 0.5) {
          s.x = s.target;
          s.target = null;
        }
      } else if (auto && !s.paused) {
        s.x += SPEED;
      }
      if (period > 0 && s.x >= period) {
        s.x -= period;
        if (s.target !== null) s.target -= period;
      }
      track.style.transform = `translate3d(${-s.x}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const next = () => {
    const s = st.current;
    s.target = (s.target ?? s.x) + STEP;
  };

  const card = (m, k, copy) => (
    <article
      key={`${copy}-${m.slug}`}
      className={`tm-card ${k % 2 ? "tm-card--low" : ""}`}
      style={{ "--tilt": `${TILT[k % TILT.length]}deg` }}
      aria-hidden={copy ? "true" : undefined}
    >
      <span className="tm-card__photo" data-tilt="">
        <Portrait m={m} />
        <span className="tm-card__tag">{m.tag}</span>
        <span className="tm-card__peek">
          <span>{m.about}</span>
          {m.linkedin && (
            <a href={m.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : 0} aria-label={`${m.name} on LinkedIn`}>
              <Icon name="linkedin" size={15} /> LinkedIn
            </a>
          )}
        </span>
      </span>
      <span className="tm-card__name">{m.name}</span>
      <span className="tm-card__role">{m.role}</span>
    </article>
  );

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
            Seven students, one purpose. Hover someone to meet them.
          </p>
        </div>
      </div>

      <div
        className="tm-rail reveal"
        style={{ "--d": "0.1s" }}
        onMouseEnter={() => (st.current.paused = true)}
        onMouseLeave={() => (st.current.paused = false)}
      >
        <div className="tm-marquee">
          <div className="tm-track" ref={trackRef}>
            {Array.from({ length: COPIES }, (_, copy) => (
              <div className="tm-strip" key={copy}>
                {team.map((m, k) => card(m, k, copy))}
              </div>
            ))}
          </div>
        </div>

        <button className="tm-next" onClick={next} aria-label="Next members">
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
};

export default Team;
