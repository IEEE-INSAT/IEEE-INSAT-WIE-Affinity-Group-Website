import { useEffect } from "react";
import prefersReducedMotion from "../utils/reducedMotion";

// Every element marked `data-tilt` leans toward the mouse in 3D.
// One listener for the whole page (event delegation), so cards added later work too.
const MAX = 10; // degrees

export default function useTilt(key) {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return undefined;

    const onMove = (e) => {
      const el = e.target.closest && e.target.closest("[data-tilt]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add("is-tilting");
      el.style.setProperty("--ry", `${(x * MAX * 2).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y * MAX * 2).toFixed(2)}deg`);
    };
    const onOut = (e) => {
      const el = e.target.closest && e.target.closest("[data-tilt]");
      if (el && !el.contains(e.relatedTarget)) {
        el.classList.remove("is-tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, [key]);
}
