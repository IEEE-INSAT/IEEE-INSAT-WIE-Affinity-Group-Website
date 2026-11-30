import React, { useEffect, useRef } from "react";
import markWhite from "../../assets/mark-white.png";
import prefersReducedMotion from "../../utils/reducedMotion";
import "./Orb.css";

// The 3D orb lives in a fixed layer. At the top of the page it sits in the hero
// (on the empty #orb-slot); as you scroll, it shrinks and flies to the top-left
// corner, where it stays as a small living logo on every other section.
// Click it there to go back to the top.
const BASE = 300; // px: the orb's drawn size, everything else is a scale of it
const lerp = (a, b, t) => a + (b - a) * t;

const Orb = () => {
  const ref = useRef(null);

  // shrink + fly to the corner, driven by scroll
  useEffect(() => {
    const el = ref.current;
    const slot = document.getElementById("orb-slot");
    const hero = document.getElementById("home");
    if (!el || !slot || !hero) return undefined;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = slot.getBoundingClientRect();
      const size0 = Math.min(r.width, r.height) * 0.9;
      const p = Math.max(0, Math.min(1, window.scrollY / (hero.offsetHeight * 0.55)));
      const t = p * p * (3 - 2 * p); // ease in-out
      const dock = window.innerWidth < 700 ? 50 : 62;
      const cx = lerp(r.left + r.width / 2, 16 + dock / 2, t);
      const cy = lerp(r.top + r.height / 2, 14 + dock / 2, t);
      const size = lerp(size0, dock, t);
      const sc = size / BASE;
      el.style.transform = `translate3d(${(cx - BASE / 2).toFixed(1)}px, ${(cy - BASE / 2).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
      // keep the lines visible when it is small: thicker strokes as it shrinks
      el.style.setProperty("--k", Math.max(1, Math.min(4, 0.7 / sc)).toFixed(2));
      el.classList.toggle("is-docked", p >= 1);
      el.classList.add("is-ready");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(slot);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // it leans toward the mouse
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return undefined;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <a
      href="#home"
      className="orb-fly"
      ref={ref}
      aria-label="Back to the top"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <span className="orb">
        <span className="orb__halo" />
        <span className="orb__ring orb__ring--1"><i /></span>
        <span className="orb__ring orb__ring--2"><i /></span>
        <span className="orb__ring orb__ring--3"><i /></span>
        <span className="orb__ring orb__ring--4"><i /></span>
        <span className="orb__core">
          <img src={markWhite} alt="" />
        </span>
      </span>
    </a>
  );
};

export default Orb;
