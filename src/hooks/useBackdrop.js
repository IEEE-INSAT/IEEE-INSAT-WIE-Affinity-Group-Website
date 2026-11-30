import { useEffect } from "react";

// The page background is one continuous surface: each section says which tone it wants
// (data-bg="dark" | "light" | "soft"), and the background glides to that tone as the
// section reaches the middle of the screen.
const TONES = {
  dark: "#140a1c",
  light: "#eadcff", /* lavender */
  soft: "#fcd9ea", /* pink */
};

export default function useBackdrop(key) {
  useEffect(() => {
    const root = document.documentElement;
    const els = document.querySelectorAll("[data-bg]");
    if (!els.length) return undefined;
    const set = (tone) => {
      root.style.setProperty("--page-bg", TONES[tone] || TONES.light);
      root.dataset.tone = tone;
    };
    set(els[0].dataset.bg);
    if (!("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          // at the very top of the page, the first section always decides
          if (window.scrollY < 40) set(els[0].dataset.bg);
          else if (e.isIntersecting) set(e.target.dataset.bg);
        }),
      { rootMargin: "-58% 0px -42% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => window.scrollY < 40 && set(els[0].dataset.bg);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key]);
}
