import { useCallback, useEffect, useRef, useState } from "react";
import prefersReducedMotion from "../utils/reducedMotion";

// Shared logic for the circular carousels (events and board):
// current index, prev/next, circular offset of each item, swipe and autoplay.
// `loop`: wrap around (board) or stop at both ends (events timeline).
export default function useCarousel(count, start = 0, autoplay = 0, loop = true) {
  const [index, setIndex] = useState(start);
  const [paused, setPaused] = useState(false);
  const swipe = useRef(null);
  const swiped = useRef(false);

  const go = useCallback(
    (d) =>
      setIndex((i) => {
        if (!count) return 0;
        return loop ? (i + d + count) % count : Math.max(0, Math.min(count - 1, i + d));
      }),
    [count, loop]
  );

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  useEffect(() => {
    if (!autoplay || paused || count < 2 || prefersReducedMotion()) return undefined;
    const t = setInterval(() => go(1), autoplay);
    return () => clearInterval(t);
  }, [autoplay, paused, count, go, index]);

  // position of item k relative to the active one, wrapping around (-n/2 .. n/2)
  const offset = (k) => {
    let o = k - index;
    if (!loop) return o;
    if (o > count / 2) o -= count;
    if (o < -count / 2) o += count;
    return o;
  };

  const handlers = {
    onPointerDown: (e) => {
      swipe.current = { x: e.clientX, moved: false };
      swiped.current = false;
    },
    onPointerMove: (e) => {
      if (swipe.current && Math.abs(e.clientX - swipe.current.x) > 8) swipe.current.moved = true;
    },
    onPointerUp: (e) => {
      if (!swipe.current) return;
      const dx = e.clientX - swipe.current.x;
      swiped.current = swipe.current.moved;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      swipe.current = null;
    },
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onKeyDown: (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    },
  };

  // true right after a swipe, so the click that ends it doesn't also "select" a card
  const wasSwipe = () => swiped.current;

  return { index, setIndex, go, offset, handlers, setPaused, wasSwipe };
}
