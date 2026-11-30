import { useEffect } from "react";

// Feeds the cursor position to any `.spot` card under it (soft pink light).
export default function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return undefined;
    const onMove = (e) => {
      const el = e.target.closest && e.target.closest(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}
