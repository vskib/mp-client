import { useEffect, useRef } from "react";

const GLYPHS = "01{}[]()<>/=+*#$%&?!;:ABCDEFHIJKLMNPRSTUVXYZ";
const CELL = 24;
const pick = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

// The letters drifting behind the hero. They light up around the cursor.
export default function GlyphField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let cells = [];
    let cols = 0;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const css = getComputedStyle(document.documentElement);
      const fg = css.getPropertyValue("--fg");
      const hot = css.getPropertyValue("--brand2");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cells.forEach((c, i) => {
        const x = (i % cols) * CELL + CELL / 2;
        const y = Math.floor(i / cols) * CELL + CELL / 2;
        const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 150);
        ctx.fillStyle = `rgb(${near > 0.05 ? hot : fg} / ${Math.min(1, 0.07 + c.glow * 0.36 + near * 0.8)})`;
        ctx.fillText(c.char, x, y);
      });
    };
    const size = () => {
      const { offsetWidth: w, offsetHeight: h } = canvas;
      const ratio = Math.min(2, devicePixelRatio);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.scale(ratio, ratio);
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      cols = Math.ceil(w / CELL);
      cells = Array.from({ length: cols * Math.ceil(h / CELL) }, () => ({
        char: pick(),
        glow: 0,
      }));
      draw();
    };
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 60) return;
      last = now;
      for (const c of cells) c.glow *= 0.93;
      for (let i = 0; i < cells.length / 90; i++) {
        const c = cells[(Math.random() * cells.length) | 0];
        c.char = pick();
        if (Math.random() < 0.3) c.glow = 1;
      }
      draw();
    };
    const move = (e) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left;
      mouse.y = e.clientY - box.top;
    };

    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    // Theme changes redraw it even when nothing moves.
    const mo = new MutationObserver(draw);
    mo.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) frame = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    if (!still) window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-[100%] w-[100%] [mask-image:linear-gradient(#000_60%,transparent)]"
    />
  );
}
