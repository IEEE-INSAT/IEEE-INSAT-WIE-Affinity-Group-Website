import { useEffect } from "react";

// Marks every `.reveal` element with `data-in` once it scrolls into view.
// (An attribute, not a class: React rewrites `className` on re-render,
// which would wipe out a class added from here.)
export default function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not([data-in])");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-in", ""));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
