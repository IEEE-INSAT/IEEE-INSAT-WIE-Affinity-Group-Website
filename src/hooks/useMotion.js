import { useEffect } from "react";
import prefersReducedMotion from "../utils/reducedMotion";

// Gives every photo frame marked `.mv` a little life:
//  - while scrolling, the photo drifts inside its rounded frame (parallax, --py)
//  - under the mouse, it leans slightly toward the cursor (--mx / --my)
// The frame itself never moves, so layouts and other animations are untouched.
export default function useMotion(key) {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const visible = new Set();
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      visible.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = (r.top + r.height / 2) / vh - 0.5; // -0.5 (top) .. 0.5 (bottom)
        el.style.setProperty("--py", Math.max(-1, Math.min(1, p)).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      onScroll();
    });
    const watch = () => document.querySelectorAll(".mv").forEach((el) => io.observe(el));
    watch();
    // frames added later (e.g. after a filter) are picked up too
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    const hover = window.matchMedia("(hover: hover)").matches;
    const onMove = (e) => {
      const el = e.target.closest && e.target.closest(".mv");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const onOut = (e) => {
      const el = e.target.closest && e.target.closest(".mv");
      if (el && !el.contains(e.relatedTarget)) {
        el.style.setProperty("--mx", "0");
        el.style.setProperty("--my", "0");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (hover) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onOut, { passive: true });
    }
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, [key]);
}
