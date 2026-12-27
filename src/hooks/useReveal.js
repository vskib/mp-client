import { useEffect, useRef } from "react";

// Hides each .rise / .timeline element that is still below the screen ("wait"),
// then plays its entrance ("in") the first time it scrolls into view. Stagger siblings with style={{ "--i": n }}.
export default function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const items = [...root.querySelectorAll(".rise, .timeline")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    items.forEach((el) => el.classList.add("wait"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.replace("wait", "in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}
