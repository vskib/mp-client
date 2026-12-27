import { useEffect, useRef, useState } from "react";
import { education, profile } from "../data/portfolio";

// An ID card on a school lanyard. The strap is a chain of points; the last one is the
// bottom of the card, so it swings as one piece. Everything is measured from the top
// centre, at full size: phones scale it down with --size in index.css.
const LINKS = 6;
const LINK = 34;
const CARD = { w: 250, h: 350 };
const STRAP = LINKS * LINK;
const GOLD = "#f2a71b";
const GREEN = "#05471b";

const straight = () => {
  const ys = Array.from({ length: LINKS + 1 }, (_, i) => i * LINK);
  return [...ys, STRAP + CARD.h].map((y) => ({ x: 0, y, px: 0, py: y }));
};
const at = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A smooth line down the strap: it curves from the middle of one link to the next. */
function pathOf(points) {
  const p = points.slice(0, -1);
  let d = `M${at(p[0].x, p[0].y)}`;
  for (let i = 1; i < p.length - 1; i++)
    d += `Q${at(p[i].x, p[i].y)} ${at((p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2)}`;
  return `${d}L${at(p.at(-1).x, p.at(-1).y)}`;
}

/** The seal is printed on the strap's last link. */
function sealOf(points) {
  const a = points[LINKS - 1];
  const b = points[LINKS];
  const turn = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90;
  return `translate(${at((a.x + b.x) / 2, (a.y + b.y) / 2)}) rotate(${turn.toFixed(1)})`;
}

function move(points, held) {
  for (const p of points.slice(1)) {
    const vx = (p.x - p.px) * 0.985;
    const vy = (p.y - p.py) * 0.985;
    p.px = p.x;
    p.py = p.y;
    p.x += vx;
    p.y += vy + 0.7;
  }
  for (let round = 0; round < 24; round++) {
    if (held) Object.assign(points.at(-1), held);
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      const want = i === points.length - 1 ? CARD.h : LINK;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const off = (Math.hypot(dx, dy) - want) / (Math.hypot(dx, dy) || 1);
      // The first point is nailed up, and a held card stays in the hand.
      const share = i === 1 ? 0 : held && i === points.length - 1 ? 1 : 0.5;
      a.x += dx * off * share;
      a.y += dy * off * share;
      b.x -= dx * off * (1 - share);
      b.y -= dy * off * (1 - share);
    }
  }
}

export default function Lanyard() {
  const box = useRef(null);
  const strap = useRef(null);
  const seal = useRef(null);
  const card = useRef(null);
  const grab = useRef(null);
  const wake = useRef(() => {});
  const end = useRef(null); // the point at the bottom of the card
  const [back, setBack] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const points = straight();
    end.current = points.at(-1);
    let frame = 0;
    let last = 0;
    let owed = 0;
    let seen = false;

    const paint = () => {
      const top = points.at(-2);
      const end = points.at(-1);
      const turn = Math.atan2(end.y - top.y, end.x - top.x) - Math.PI / 2;
      strap.current.setAttribute("d", pathOf(points));
      seal.current.setAttribute("transform", sealOf(points));
      card.current.style.transform = `translate(${top.x}px, ${top.y}px) rotate(${turn}rad)`;
    };
    const tick = (now) => {
      owed += Math.min(50, now - last);
      last = now;
      for (; owed >= 16; owed -= 16) move(points, grab.current?.at);
      paint();
      const still = points.every((p) => Math.hypot(p.x - p.px, p.y - p.py) < 0.02);
      frame = seen && (grab.current || !still) ? requestAnimationFrame(tick) : 0;
    };
    wake.current = () => {
      if (frame || !seen) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      const first = e.isIntersecting && !seen;
      seen = e.isIntersecting;
      if (first) points.at(-1).px -= 5; // a push as it comes into view
      wake.current();
    }, { threshold: 0.3 });
    io.observe(box.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      wake.current = () => {};
    };
  }, []);

  const where = (e) => {
    const r = box.current.getBoundingClientRect();
    const size = Number(getComputedStyle(box.current).getPropertyValue("--size"));
    return {
      x: (e.clientX - r.left - r.width / 2) / size,
      y: (e.clientY - r.top) / size,
    };
  };
  const down = (e) => {
    const p = where(e);
    const { x, y } = end.current ?? p; // nothing swings with reduced motion
    grab.current = { from: p, end: { x, y }, moved: false, at: { x, y } };
    wake.current();
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const drag = (e) => {
    const g = grab.current;
    if (!g) return;
    const p = where(e);
    if (Math.hypot(p.x - g.from.x, p.y - g.from.y) > 6) g.moved = true;
    if (!g.moved) return;
    // The card moves as far as the hand does, from where it was picked up.
    g.at = { x: g.end.x + p.x - g.from.x, y: g.end.y + p.y - g.from.y };
    wake.current();
  };
  const dropped = useRef(false);
  const up = () => {
    dropped.current = !!grab.current?.moved;
    grab.current = null;
    wake.current();
  };

  return (
    <div
      ref={box}
      className="lanyard relative mx-auto w-[100%] max-w-[26rem]"
      style={{ "--full": `${STRAP + CARD.h + 30}px` }}
    >
      <div className="absolute inset-x-0 top-0 origin-top [transform:scale(var(--size))]">
        {/* The clamp it hangs from, over the edge of the cards above. */}
        <span
          aria-hidden
          className="absolute left-[50%] top-[-0.5rem] z-20 h-[1rem] w-[2.6rem] -translate-x-[50%] rounded-[0.3rem] bg-gradient-to-b from-[#ddd] to-[#888]"
        />
        <svg
          aria-hidden
          className="pointer-events-none absolute left-[50%] top-0 overflow-visible"
          width="1"
          height="1"
        >
          <defs>
            <path ref={strap} id="strap" d={pathOf(straight())} />
          </defs>
          <use href="#strap" fill="none" stroke={GREEN} strokeWidth="30" />
          <use href="#strap" fill="none" stroke={GOLD} strokeWidth="24" />
          <text fill="#1c1204" fontSize="11.5" fontWeight="700" dy="4">
            <textPath href="#strap" startOffset="14" textLength="152">
              {education.lanyard}
            </textPath>
          </text>
          <g ref={seal} transform={sealOf(straight())}>
            <image href={education.seal} x="-10.5" y="-9" width="21" height="21" />
          </g>
        </svg>
        <div
          ref={card}
          className="absolute left-[50%] top-0 origin-top"
          style={{
            width: CARD.w,
            height: CARD.h,
            marginLeft: -CARD.w / 2,
            transform: `translate(0px, ${STRAP}px)`,
            perspective: 1000,
          }}
        >
          <span
            aria-hidden
            className="absolute left-[50%] top-[-0.6rem] z-10 h-[1.6rem] w-[2.4rem] -translate-x-[50%] rounded-[0.35rem] bg-gradient-to-b from-[#ddd] to-[#888]"
          />
          <button
            type="button"
            aria-pressed={back}
            aria-label="Flip my ID card"
            onPointerDown={down}
            onPointerMove={drag}
            onPointerUp={up}
            onPointerCancel={up}
            onClick={() => {
              if (!dropped.current) setBack(!back);
              dropped.current = false;
            }}
            className={`id-flip ${back ? "back" : ""} relative block h-[100%] w-[100%] cursor-grab touch-pan-y select-none rounded-[1.25rem] text-left active:cursor-grabbing`}
          >
            <span className="id-face rounded-[1.25rem] bg-[#161616] text-white shadow-2xl">
              <img
                src={profile.photo}
                alt=""
                draggable={false}
                loading="lazy"
                className="h-[100%] w-[100%] object-cover object-[60%_50%] grayscale"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04310f] via-[#04310f]/85 to-transparent px-[1.1rem] pb-[1.1rem] pt-[4rem]">
                <span className="block font-display text-[1.9rem] italic leading-none">
                  {profile.name}
                </span>
                <span className="mt-[0.4rem] block text-[0.85rem] text-white/80">
                  {profile.roles[0]}
                </span>
              </span>
            </span>
            <span className="id-face flex flex-col justify-between rounded-[1.25rem] border-[6px] border-[#f2a71b] bg-[#05471b] p-[1.1rem] text-white shadow-2xl">
              <img
                src={education.seal}
                alt=""
                draggable={false}
                loading="lazy"
                className="mx-auto mt-[1.25rem] w-[8.5rem]"
              />
              <span className="text-[0.92rem] font-medium leading-snug">
                {education.degree}
                <span className="mt-[0.5rem] block">{education.school}</span>
                <span className="block">{education.period}</span>
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
