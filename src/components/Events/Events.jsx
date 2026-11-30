import React, { useCallback, useEffect, useRef, useState } from "react";
import events from "../../data/events";
import EventModal, { Cover } from "./EventModal";
import { formatRange, parseDate } from "../../utils/events";
import "./Events.css";

const pad = (n) => String(n).padStart(2, "0");
const TILT = [-2.2, 1.6, -1, 2.4, -1.8, 0.8, 2, -2.6];

// oldest first: you walk forward through the story
const LIST = events.map((e) => ({ ...e, d: parseDate(e.date) })).sort((a, b) => a.d - b.d);
const YEARS = [...new Set(LIST.map((e) => e.d.getFullYear()))];

// the strip: a big year marker, then that year's events
const ITEMS = [];
YEARS.forEach((y) => {
  ITEMS.push({ type: "year", year: y, count: LIST.filter((e) => e.d.getFullYear() === y).length });
  LIST.filter((e) => e.d.getFullYear() === y).forEach((ev) => ITEMS.push({ type: "event", ev, n: LIST.indexOf(ev) }));
});

const Events = () => {
  const trackRef = useRef(null);
  const [seen, setSeen] = useState(1); // events scrolled past
  const [year, setYear] = useState(YEARS[0]);
  const [progress, setProgress] = useState(0);
  const [ends, setEnds] = useState({ start: true, end: false });
  const [modal, setModal] = useState(null);
  const drag = useRef(null);
  const dragged = useRef(false);

  // the strip scrolls sideways on its own; the page keeps scrolling normally
  useEffect(() => {
    const track = trackRef.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = track.scrollWidth - track.clientWidth;
      const x = track.scrollLeft;
      const line = x + track.clientWidth * 0.6;
      let y = YEARS[0];
      track.querySelectorAll("[data-year]").forEach((el) => {
        if (el.offsetLeft <= line) y = Number(el.dataset.year);
      });
      const passed = [...track.querySelectorAll("[data-card]")].filter((el) => el.offsetLeft <= line).length;
      setYear(y);
      setSeen(Math.max(1, passed));
      setProgress(max > 0 ? x / max : 1);
      setEnds({ start: x < 4, end: x > max - 4 });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // click-and-drag with the mouse (touch already swipes natively)
  const onDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft };
    dragged.current = false;
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 5) {
      dragged.current = true;
      trackRef.current.classList.add("is-dragging");
    }
    trackRef.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    drag.current = null;
    trackRef.current.classList.remove("is-dragging");
  };

  const slide = (dir) => {
    const t = trackRef.current;
    t.scrollBy({ left: dir * t.clientWidth * 0.8, behavior: "smooth" });
  };

  const jump = useCallback((y) => {
    const t = trackRef.current;
    const el = t.querySelector(`[data-year="${y}"]`);
    if (el) t.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
  }, []);

  return (
    <section id="events" className="events" data-bg="dark">
      <span className="events__glow events__glow--1" aria-hidden="true" />
      <span className="events__glow events__glow--2" aria-hidden="true" />

      <div className="ev-inner">
        <header className="ev-head">
          <div>
            <h2 className="ev-title">
              From <em>{LIST[0].title}</em> to <em>{LIST[LIST.length - 1].title.split(":")[0]}</em>.
            </h2>
            <p className="ev-sub">
              {LIST.length} events since {YEARS[0]}, in the order we lived them.{" "}
              <span className="ev-sub__hint">Drag the strip or use the arrows to walk through them.</span>
            </p>
          </div>
          <nav className="ev-years" aria-label="Jump to a year">
            {YEARS.map((y) => (
              <button key={y} className={y === year ? "is-active" : ""} onClick={() => jump(y)}>
                {y}
              </button>
            ))}
          </nav>
        </header>

        <div
          className="ev-track"
          ref={trackRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
        >
          {ITEMS.map((it) =>
            it.type === "year" ? (
              <div className="ev-year" data-year={it.year} key={`y${it.year}`}>
                <span className="ev-year__num">{it.year}</span>
                <span className="ev-year__count">
                  {it.count} {it.count === 1 ? "event" : "events"}
                </span>
              </div>
            ) : (
              <button
                key={it.ev.id}
                data-card=""
                className={`ev-card ${it.n % 2 ? "ev-card--low" : ""}`}
                style={{ "--tilt": `${TILT[it.n % TILT.length]}deg` }}
                onClick={() => !dragged.current && setModal(it.ev)}
                aria-label={`${it.ev.title}, ${formatRange(it.ev)}. Read more`}
              >
                <span className="ev-card__photo mv">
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
            )
          )}
          <div className="ev-end">
            <p>And the next one is already being planned.</p>
            <a href="#join">Be part of it →</a>
          </div>
        </div>

        <footer className="ev-foot">
          <button onClick={() => slide(-1)} disabled={ends.start} aria-label="Earlier events">
            ←
          </button>
          <span className="ev-foot__count" aria-hidden="true">
            {pad(seen)} <i>/ {pad(LIST.length)}</i>
          </span>
          <span className="ev-foot__bar" aria-hidden="true">
            <span style={{ width: `${progress * 100}%` }} />
          </span>
          <span className="ev-foot__year" aria-hidden="true">
            {year}
          </span>
          <button onClick={() => slide(1)} disabled={ends.end} aria-label="Later events">
            →
          </button>
        </footer>
      </div>

      {modal && <EventModal ev={modal} onClose={() => setModal(null)} />}
    </section>
  );
};

export default Events;
