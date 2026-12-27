import { useRef, useState } from "react";
import { profile } from "../data/portfolio";

// Gliding a cursor or finger over the photo shows the suit underneath it. A click or
// tap puts the whole suit on, and another takes it off.
export default function Portrait() {
  const card = useRef(null);
  const start = useRef(null); // where a finger went down
  const glided = useRef(false);
  const [locked, setLocked] = useState(false);
  const [peek, setPeek] = useState(false);

  const move = (e) => {
    const touch = e.pointerType !== "mouse";
    if (touch) {
      if (!start.current) return;
      if (Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 8)
        glided.current = true;
    }
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    const set = (name, value) => card.current.style.setProperty(name, value);
    set("--mx", `${x * 100}%`);
    set("--my", `${y * 100}%`);
    if (!touch) {
      set("--ry", `${(x - 0.5) * 12}deg`);
      set("--rx", `${(0.5 - y) * 12}deg`);
    }
    setPeek(true);
  };
  const down = (e) => {
    glided.current = false;
    if (e.pointerType === "mouse") return;
    start.current = { x: e.clientX, y: e.clientY };
    move(e);
  };
  const leave = () => {
    start.current = null;
    setPeek(false);
    card.current.style.setProperty("--rx", "0deg");
    card.current.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      className="portrait touch-pan-y"
      onPointerDown={down}
      onPointerMove={move}
      onPointerLeave={leave}
      onPointerCancel={leave}
    >
      <button
        ref={card}
        type="button"
        aria-pressed={locked}
        aria-label="Show me as Spider-Man"
        onClick={() => {
          if (!glided.current) setLocked(!locked);
          glided.current = false;
        }}
        className={`portrait-card relative block aspect-[4/5] w-[100%] select-none overflow-hidden rounded-[1.75rem] border-[1px] border-line bg-card shadow-[0_2rem_5rem_-2rem_rgb(0_0_0/0.6)] ${locked ? "locked" : ""} ${peek ? "peek" : ""}`}
      >
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          draggable={false}
          className="absolute inset-0 h-[100%] w-[100%] object-cover object-[60%_60%]"
        />
        <img
          src={profile.suit}
          alt=""
          draggable={false}
          className="portrait-suit absolute inset-0 h-[100%] w-[100%] object-cover object-[60%_60%]"
        />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-[1.25rem] pb-[1rem] pt-[4rem] text-left text-[0.85rem] text-white"
        >
          <span className="hidden [@media(hover:hover)]:inline">
            {locked ? "Click to take the suit off" : "Glide over me, or click to suit up"}
          </span>
          <span className="[@media(hover:hover)]:hidden">
            {locked ? "Tap to take the suit off" : "Glide over me, or tap to suit up"}
          </span>
        </span>
      </button>
    </div>
  );
}
