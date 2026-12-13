import { useRef, useState } from "react";
import { UserRound } from "lucide-react";
import { profile } from "../data/portfolio";

// The portrait starts underexposed, then the phone's flash "fires" and the
// photo develops. Hovering takes another shot and brings in the colour.
// The flash position is set by --flash-x / --flash-y in index.css: update it
// if you replace the photo.
export default function Portrait() {
  const [imgOk, setImgOk] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [shot, setShot] = useState(0);
  const lastShot = useRef(0);

  const shoot = () => {
    const now = Date.now();
    if (!loaded || now - lastShot.current < 2000) return; // never strobe
    lastShot.current = now;
    setShot((n) => n + 1);
  };

  return (
    <div
      onMouseEnter={shoot}
      className="portrait relative w-[80%] max-w-[26rem] md:w-[100%] aspect-square"
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-gradient-to-b from-card to-bg border-[1px] border-line"
      />
      <div
        aria-hidden
        className="absolute inset-[8%] rounded-full bg-brand/20 blur-[3rem]"
      />

      {imgOk ? (
        <>
          <div
            className={`absolute inset-0 ${loaded ? "portrait-expose" : "opacity-0"}`}
          >
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              onLoad={() => {
                lastShot.current = Date.now();
                setLoaded(true);
              }}
              onError={() => setImgOk(false)}
              className="w-full h-full rounded-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          {loaded && (
            <div
              key={shot}
              aria-hidden
              className={`pointer-events-none ${shot === 0 ? "flash-first" : ""}`}
            >
              <span className="flash-wash" />
              <span className="flash-burst" />
              <span className="flash-streak" />
              <span className="flash-streak flash-streak-2" />
            </div>
          )}
        </>
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center rounded-full bg-card text-muted"
          role="img"
          aria-label="Profile photo unavailable"
        >
          <UserRound size={100} strokeWidth={1} />
        </div>
      )}

      <div
        aria-hidden
        className="absolute inset-0 rounded-full shadow-[inset_0_-3rem_4rem_-2rem_rgba(255,107,0,.45)] pointer-events-none"
      />
    </div>
  );
}
