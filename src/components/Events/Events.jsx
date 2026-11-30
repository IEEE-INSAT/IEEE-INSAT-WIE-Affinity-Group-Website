import React, { useEffect, useRef, useState } from "react";
import prefersReducedMotion from "../../utils/reducedMotion";
import events from "../../data/events";
import EventModal, { Cover } from "./EventModal";
import { formatRange, parseDate } from "../../utils/events";
import "./Events.css";

const TILT = [-2.2, 1.6, -1, 2.4, -1.8, 0.8, 2, -2.6];

// newest first: from this year back to where it all started
const LIST = events
  .map((e) => ({ ...e, d: parseDate(e.date) }))
  .sort((a, b) => b.d - a.d);
const YEARS = [...new Set(LIST.map((e) => e.d.getFullYear()))];

// the strip: a big year marker, then that year's events
const ITEMS = [];
YEARS.forEach((y) => {
  ITEMS.push({
    type: "year",
    year: y,
    count: LIST.filter((e) => e.d.getFullYear() === y).length,
  });
  LIST.filter((e) => e.d.getFullYear() === y).forEach((ev) =>
    ITEMS.push({ type: "event", ev, n: LIST.indexOf(ev) }),
  );
});

const SPEED = 0.45; // px per frame when it drifts on its own
const STEP = 420; // px the arrow moves the strip

const Events = () => {
  const [modal, setModal] = useState(null);
  const trackRef = useRef(null);
  const st = useRef({ x: 0, target: null, paused: false });

  // the strip drifts on its own; the arrow glides it forward; it loops without a seam
  useEffect(() => {
    const track = trackRef.current;
    const s = st.current;
    const auto = !prefersReducedMotion();
    let raf = 0;
    const tick = () => {
      const half = track.scrollWidth / 2;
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
      if (half > 0 && s.x >= half) {
        s.x -= half;
        if (s.target !== null) s.target -= half;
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

  // the strip is drawn twice so it can loop forever without a seam
  const renderStrip = (copy) =>
    ITEMS.map((it) =>
      it.type === "year" ? (
        <div className="ev-year" key={`${copy}-y${it.year}`}>
          <span className="ev-year__num">{it.year}</span>
          <span className="ev-year__count">
            {it.count} {it.count === 1 ? "event" : "events"}
          </span>
        </div>
      ) : (
        <button
          key={`${copy}-${it.ev.id}`}
          className={`ev-card ${it.n % 2 ? "ev-card--low" : ""}`}
          style={{ "--tilt": `${TILT[it.n % TILT.length]}deg` }}
          onClick={() => setModal(it.ev)}
          tabIndex={copy ? -1 : 0}
          aria-label={`${it.ev.title}, ${formatRange(it.ev)}. Read more`}
        >
          <span className="ev-card__photo mv" data-tilt="">
            <Cover ev={it.ev} />
            <span className="ev-card__peek">
              <span>{it.ev.description}</span>
              <b>Read the story →</b>
            </span>
          </span>
          <span className="ev-card__meta">
            <time>{formatRange(it.ev)}</time>
            <span className="ev-card__cat">{it.ev.category}</span>
          </span>
          <span className="ev-card__title">{it.ev.title}</span>
        </button>
      ),
    );

  return (
    <section id="events" className="events" data-bg="dark">
      <span className="events__glow events__glow--1" aria-hidden="true" />
      <span className="events__glow events__glow--2" aria-hidden="true" />

      <div className="ev-inner">
        <header className="ev-head">
          <div>
            <h2 className="ev-title">
              From <em>{YEARS[0]}</em> back to{" "}
              <em>{YEARS[YEARS.length - 1]}</em>.
            </h2>
            <p className="ev-sub">
              {LIST.length} events, from the latest to where it all started.{" "}
              <span className="ev-sub__hint">
                Hover to pause, use the arrow to go faster, click a card to read
                the story.
              </span>
            </p>
          </div>
        </header>

        <div
          className="ev-rail"
          onMouseEnter={() => (st.current.paused = true)}
          onMouseLeave={() => (st.current.paused = false)}
        >
          <div className="ev-marquee">
            <div className="ev-track" ref={trackRef}>
              <div className="ev-strip">{renderStrip(0)}</div>
              <div className="ev-strip" aria-hidden="true">
                {renderStrip(1)}
              </div>
            </div>
          </div>

          <button className="ev-next" onClick={next} aria-label="Next events">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {modal && <EventModal ev={modal} onClose={() => setModal(null)} />}
    </section>
  );
};

export default Events;
