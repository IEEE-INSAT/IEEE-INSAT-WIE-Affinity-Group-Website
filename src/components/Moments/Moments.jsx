import React, { useCallback, useEffect, useRef, useState } from "react";
import { all } from "../../data/photos";
import Icon from "../Icon/Icon";
import prefersReducedMotion from "../../utils/reducedMotion";
import "./Moments.css";

// An endless wall of photos you can drag in any direction.
// The 18 photos form a 6x3 pattern; the DOM pool is a multiple of that pattern,
// so each node keeps its photo while it wraps around the edges.
const PAT_C = 6;
const PAT_R = 3;
const mod = (a, n) => ((a % n) + n) % n;

const Wall = ({ onOpen }) => {
  const stageRef = useRef(null);
  const nodes = useRef([]);
  const [grid, setGrid] = useState(null);
  const state = useRef({ x: 0, y: 0, vx: 0, vy: 0, drag: null, moved: 0, visible: false });

  useEffect(() => {
    const el = stageRef.current;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const cw = w < 640 ? 200 : 300;
      const ch = Math.round(cw * 1.15);
      const cols = Math.ceil((Math.ceil(w / cw) + 2) / PAT_C) * PAT_C;
      const rows = Math.ceil((Math.ceil(h / ch) + 2) / PAT_R) * PAT_R;
      setGrid((g) => (g && g.cw === cw && g.cols === cols && g.rows === rows ? g : { cw, ch, cols, rows }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!grid) return undefined;
    const el = stageRef.current;
    const s = state.current;
    const reduce = prefersReducedMotion();
    const { cw, ch, cols, rows } = grid;
    const W = cols * cw;
    const H = rows * ch;
    let raf = 0;

    const place = () => {
      const cx = el.clientWidth / 2;
      const cy = el.clientHeight / 2;
      for (let i = 0; i < nodes.current.length; i += 1) {
        const n = nodes.current[i];
        if (!n) continue;
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = mod(c * cw + s.x, W) - cw;
        const y = mod(r * ch + s.y + (c % 2 ? ch / 2 : 0), H) - ch;
        const dx = (x + cw / 2 - cx) / el.clientWidth;
        const dy = (y + ch / 2 - cy) / el.clientHeight;
        const sc = 1 - Math.min(0.14, (dx * dx + dy * dy) * 0.22);
        n.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${sc.toFixed(3)})`;
      }
    };

    const tick = () => {
      if (!s.drag) {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
        if (!reduce) s.x -= 0.3;
      }
      place();
      raf = s.visible ? requestAnimationFrame(tick) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      if (s.visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    place();

    const down = (e) => {
      s.drag = { x: e.clientX, y: e.clientY };
      s.moved = 0;
      s.vx = 0;
      s.vy = 0;
    };
    const move = (e) => {
      if (!s.drag) return;
      const dx = e.clientX - s.drag.x;
      const dy = e.pointerType === "touch" ? 0 : e.clientY - s.drag.y;
      s.x += dx;
      s.y += dy;
      s.vx = dx;
      s.vy = dy;
      s.moved += Math.abs(dx) + Math.abs(dy);
      if (s.moved > 6) {
        el.classList.add("is-dragging");
        if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
      }
      s.drag.x = e.clientX;
      s.drag.y = e.clientY;
      if (!raf) place();
    };
    const up = () => {
      if (!s.drag) return;
      s.drag = null;
      el.classList.remove("is-dragging");
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", up);
    };
  }, [grid]);

  const cells = grid ? grid.cols * grid.rows : 0;

  return (
    <div className="wall" ref={stageRef}>
      {Array.from({ length: cells }, (_, i) => {
        const c = i % grid.cols;
        const r = Math.floor(i / grid.cols);
        const idx = (c % PAT_C) + PAT_C * (r % PAT_R);
        const p = all[idx];
        return (
          <div
            key={`${grid.cols}-${i}`}
            className="wall__cell"
            ref={(n) => {
              nodes.current[i] = n;
            }}
            style={{ width: grid.cw, height: grid.ch }}
          >
            <button
              className="wall__photo"
              onClick={() => state.current.moved < 6 && onOpen(idx)}
              tabIndex={c < PAT_C && r < PAT_R ? 0 : -1}
              aria-label={`Open photo: ${p.caption}`}
            >
              <img src={p.src} alt="" loading="lazy" draggable="false" />
              <span>{p.caption}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
};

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
          Drag to explore · click to open
        </span>
      </div>

      <Wall onOpen={setCurrent} />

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
