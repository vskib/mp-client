import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import {
  useDragControls,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";
import { shouldDismiss } from "../lib/dismiss";
import { motionEngine } from "../lib/loadMotion";
import { Badges, Features, Links, Thumb } from "./projectParts";

const REST = { x: 0, y: 0, scale: 1, opacity: 1 };
const SPRING = { type: "spring", bounce: 0.15, visualDuration: 0.4 };
// The rest values end it once it is out of sight, not when it stops creeping.
const EXIT = {
  type: "spring",
  bounce: 0,
  visualDuration: 0.3,
  restDelta: 8,
  restSpeed: 200,
};

const cardOf = (id) => document.querySelector(`[data-project="${id}"]`);

function usePhone() {
  const query = "(max-width: 639px)";
  const [phone, setPhone] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const update = () => setPhone(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return phone;
}

// A bottom sheet on phones and a window on larger screens. It grows out of the
// project's card, and can be caught at any point, even while closing.
//
// `open` follows the address. A close started here changes the address once it has
// finished (onClose); the back button has already changed it (onExited).
export default function ProjectDialog({
  p,
  open,
  onClose,
  onReopen,
  onExited,
}) {
  const panel = useRef(null);
  const text = useRef(null);
  const phone = usePhone();
  const reduced = useReducedMotion();
  const drag = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const opacity = useMotionValue(1);
  const playing = useRef([]);
  const [closing, setClosing] = useState(false);

  const now = useRef({});
  now.current = { open, onClose, onExited };
  const run = useRef(0); // an exit that was caught must not finish
  const stage = useRef("open"); // open, closing or closed
  const dragged = useRef(false);
  // A tap that catches the sheet can end on the backdrop, because the sheet moved.
  const outside = useRef(false);
  const letGo = useRef(() => {}); // stops listening for the finger to lift

  const stop = () => playing.current.forEach((a) => a.stop());

  const jump = (target) => {
    stop();
    const values = { x, y, scale, opacity };
    for (const key in target) values[key].jump(target[key]);
  };

  /** Moves there from wherever the panel is now. Resolves when it arrives, or as
   *  soon as it has faded out. */
  const glide = (target, transition) => {
    stop();
    const values = { x, y, scale, opacity };
    const keys = Object.keys(target);
    playing.current = keys.map((key) =>
      motionEngine()(
        values[key],
        target[key],
        key === "opacity"
          ? { duration: 0.2 }
          : reduced
            ? { duration: 0 }
            : transition,
      ),
    );
    return target.opacity === 0
      ? playing.current[keys.indexOf("opacity")]
      : Promise.all(playing.current);
  };

  /** Where the panel sits when it lies over its card, or null if that is off screen. */
  const overCard = () => {
    const card = cardOf(p.id)?.getBoundingClientRect();
    if (!card || card.bottom < 0 || card.top > window.innerHeight) return null;
    const { offsetLeft, offsetTop, offsetWidth } = panel.current;
    return {
      x: card.left + card.width / 2 - (offsetLeft + offsetWidth / 2),
      y: card.top - offsetTop,
      scale: card.width / offsetWidth,
      opacity: 0,
    };
  };

  /** Where the panel comes from when there is no card, and where a sheet goes. */
  const offScreen = () =>
    phone
      ? { ...REST, y: window.innerHeight - panel.current.offsetTop }
      : { ...REST, scale: 0.96, opacity: 0 };

  const settle = () => {
    stage.current = "open";
    setClosing(false);
    glide(REST, SPRING);
    if (!now.current.open) onReopen();
  };

  const leave = () => {
    if (stage.current !== "open") return;
    const finish = () => {
      stage.current = "closed";
      if (now.current.open) now.current.onClose();
      else now.current.onExited();
    };
    if (!motionEngine()) return finish();
    stage.current = "closing";
    setClosing(true);
    const id = ++run.current;
    const target = reduced
      ? { opacity: 0 }
      : (!phone && overCard()) || offScreen();
    glide(target, EXIT).then(() => {
      if (id === run.current) finish();
    });
  };

  // Touching the handle or screenshot takes over from any animation.
  const grab = (e) => {
    outside.current = false;
    if (!phone || !motionEngine()) return;
    run.current++;
    stage.current = "open";
    dragged.current = false;
    stop();
    setClosing(false);
    glide({ x: 0, scale: 1, opacity: 1 }, { duration: 0.15 });
    drag.start(e);
    letGo.current();
    const release = () => {
      letGo.current();
      if (!dragged.current) settle();
    };
    letGo.current = () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  };

  const drop = (_, info) => {
    if (!panel.current) return; // closed with Escape or Back while held
    const height = panel.current.offsetHeight;
    if (shouldDismiss({ y: y.get(), velocity: info.velocity.y, height })) leave();
    else settle();
  };

  useLayoutEffect(() => {
    if (!motionEngine()) return;
    jump(reduced ? { opacity: 0 } : overCard() || offScreen());
    glide(REST, SPRING);
  }, []);

  // The back and forward buttons.
  useEffect(() => {
    if (!open && stage.current === "closed") onExited();
    else if (!open) leave();
    else if (stage.current !== "open") {
      run.current++;
      settle();
    }
  }, [open]);

  const latest = useRef({});
  latest.current = { leave };

  // Keep keyboard focus inside the dialog, then return it to the project's card.
  useEffect(() => {
    const fromCard = history.state?.project;
    text.current.focus({ preventScroll: true }); // so the arrow keys scroll it
    const onKey = (e) => {
      if (e.key === "Escape") return latest.current.leave();
      if (e.key !== "Tab") return;
      const items = panel.current.querySelectorAll(
        "a[href], button, [data-scroll]",
      );
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && at === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Turning the phone moves the resting place, so go straight to the new one.
    const onResize = () => {
      if (motionEngine() && stage.current === "open") jump(REST);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      letGo.current();
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
      // A direct link opens the project without passing its card, so scroll there.
      cardOf(p.id)?.focus({ preventScroll: fromCard });
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[60] grid items-end sm:place-items-center sm:p-[4%]">
      <div
        aria-hidden
        onPointerDown={() => (outside.current = true)}
        onClick={() => outside.current && leave()}
        className={`dialog-backdrop ${closing ? "closing" : ""} absolute inset-0 bg-black/70 backdrop-blur-sm`}
      />
      <m.div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        style={{ x, y, scale, opacity, originY: 0 }}
        drag={phone ? "y" : false}
        dragListener={false}
        dragControls={drag}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 1 }}
        dragMomentum={false}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={drop}
        className="card relative flex w-[100%] max-w-[44rem] max-h-[90vh] supports-[height:1dvh]:max-h-[90dvh] flex-col overflow-hidden rounded-b-none sm:rounded-b-[1.75rem] focus:outline-none"
      >
        <div className="relative shrink-0">
          <div data-grip onPointerDown={grab} className="max-sm:touch-none">
            <div
              aria-hidden
              className="grid h-[1.4rem] place-items-center sm:hidden"
            >
              <span className="h-[0.3rem] w-[2.75rem] rounded-full bg-white/40" />
            </div>
            <Thumb p={p} className="h-[12rem] sm:h-[min(18rem,35vh)]" />
          </div>
          <button
            onClick={leave}
            aria-label="Close"
            className="absolute top-[2.2rem] sm:top-[1rem] right-[1rem] grid place-items-center w-[2.75rem] h-[2.75rem] rounded-full bg-bg/90 border-[1px] border-line text-fg hover:border-brand"
          >
            <X size={18} />
          </button>
        </div>
        <div
          ref={text}
          data-scroll
          tabIndex={0}
          role="region"
          aria-label={`About ${p.name}`}
          className="focus-visible:outline-offset-[-3px] min-h-0 overflow-y-auto overscroll-contain space-y-[1.25rem] p-[6%] pb-[max(6%,env(safe-area-inset-bottom))]"
        >
          <h3 className="font-display italic text-[2.6rem] leading-none">{p.name}</h3>
          <p className="text-[1rem] leading-relaxed text-muted">
            {p.details}
          </p>
          {p.imageNote && (
            <p className="text-[0.85rem] text-muted">{p.imageNote}</p>
          )}
          {p.caseStudy?.map((s) => (
            <div key={s.title}>
              <h4 className="mb-[0.5rem] font-medium">{s.title}</h4>
              <p className="text-[0.95rem] leading-relaxed text-muted">
                {s.body}
              </p>
            </div>
          ))}
          <div>
            <h4 className="mb-[0.5rem] font-medium">Key features</h4>
            <Features items={p.features} />
          </div>
          <div>
            <h4 className="mb-[0.5rem] font-medium">Tech stack</h4>
            <Badges items={p.stack} />
          </div>
          <div className="flex flex-wrap gap-[0.5rem]">
            <Links p={p} />
          </div>
        </div>
      </m.div>
    </div>
  );
}
