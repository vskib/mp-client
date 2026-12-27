import { useRef } from "react";
import { profile } from "../data/portfolio";

// The photo tilts toward the mouse.
export default function Portrait() {
  const card = useRef(null);

  const tilt = (rx, ry) => {
    card.current.style.setProperty("--rx", `${rx}deg`);
    card.current.style.setProperty("--ry", `${ry}deg`);
  };
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    tilt((0.5 - y) * 12, (x - 0.5) * 12);
  };

  return (
    <div
      className="portrait"
      onPointerMove={move}
      onPointerLeave={() => tilt(0, 0)}
    >
      <div
        ref={card}
        className="portrait-card relative aspect-[4/5] w-[100%] select-none overflow-hidden rounded-[1.75rem] border-[1px] border-line bg-card shadow-[0_2rem_5rem_-2rem_rgb(0_0_0/0.6)]"
      >
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          draggable={false}
          className="absolute inset-0 h-[100%] w-[100%] object-cover object-[60%_60%]"
        />
      </div>
    </div>
  );
}
