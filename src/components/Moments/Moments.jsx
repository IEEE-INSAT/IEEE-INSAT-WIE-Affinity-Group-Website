import React, { useCallback, useEffect, useState } from "react";
import { all } from "../../data/photos";
import Icon from "../Icon/Icon";
import "./Moments.css";

const mod = (a, n) => ((a % n) + n) % n;

// Two rows of photos scrolling on their own, in opposite directions.
// Each row is drawn twice so it loops without a seam; hover pauses it.
const ROWS = [all.filter((_, i) => i % 2 === 0), all.filter((_, i) => i % 2 === 1)];

const Rows = ({ onOpen }) => (
  <div className="reel">
    {ROWS.map((row, r) => (
      <div className={`reel__row ${r ? "reel__row--rev" : ""}`} key={r} style={{ "--dur": `${row.length * 6}s` }}>
        <div className="reel__track">
          {[0, 1].map((copy) =>
            row.map((p) => {
              const idx = all.indexOf(p);
              return (
                <button
                  key={`${copy}-${idx}`}
                  className="reel__photo"
                  data-tilt=""
                  onClick={() => onOpen(idx)}
                  tabIndex={copy ? -1 : 0}
                  aria-hidden={copy ? "true" : undefined}
                  aria-label={`Open photo: ${p.caption}`}
                >
                  <img src={p.src} alt="" loading="lazy" draggable="false" />
                  <span>{p.caption}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    ))}
  </div>
);

const Moments = () => {
  const [current, setCurrent] = useState(null);
  const close = useCallback(() => setCurrent(null), []);
  const step = useCallback((d) => setCurrent((c) => (c === null ? c : mod(c + d, all.length))), []);

  useEffect(() => {
    if (current === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [current, close, step]);

  const photo = current !== null ? all[current] : null;

  return (
    <section id="moments" className="moments" data-bg="soft">
      <div className="container moments__head">
        <div className="section-head">
          <h2 className="h2 reveal" style={{ "--d": "0.08s" }}>
            Moments we <em>made together</em>
          </h2>
        </div>
        <span className="moments__hint reveal" style={{ "--d": "0.16s" }}>
          Hover to pause · click to open
        </span>
      </div>

      <Rows onOpen={setCurrent} />

      {photo && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.caption} onClick={close}>
          <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()} key={current}>
            <img src={photo.src} alt={photo.caption} />
            <figcaption>
              <span>{photo.caption}</span>
              <small>
                {current + 1} / {all.length}
              </small>
            </figcaption>
          </figure>
          <button className="lightbox__btn lightbox__btn--prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">
            <Icon name="chevronLeft" size={22} />
          </button>
          <button className="lightbox__btn lightbox__btn--next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">
            <Icon name="chevronRight" size={22} />
          </button>
          <button className="lightbox__close" onClick={close} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Moments;
