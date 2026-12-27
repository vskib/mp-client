import { useEffect, useRef, useState } from "react";

// Types `text` out once the element scrolls into view. It starts complete, so it
// can be read without scripts.
// Returns [ref, number of characters to show].
export default function useTyped(text, speed = 14) {
  const ref = useRef(null);
  const [count, setCount] = useState(text.length);
  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (
      !el ||
      reduced ||
      !("IntersectionObserver" in window) ||
      el.getBoundingClientRect().top < window.innerHeight
    )
      return;
    setCount(0);
    let frame;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const n = Math.min(
            text.length,
            Math.max(0, Math.floor((now - start) / speed)),
          );
          setCount(n);
          if (n < text.length) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [text, speed]);
  return [ref, count];
}
