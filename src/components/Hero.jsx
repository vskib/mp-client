import { Download, FolderGit2, Mail } from "lucide-react";
import { profile, socials, skillGroups } from "../data/portfolio";
import SocialIcon from "./SocialIcon";
import Portrait from "./Portrait";
import techIcon from "./techIcons";

const skills = skillGroups.flatMap((g) => g.items);
const rings = [
  { id: "outer", radius: 44, offset: -1.2, spin: "44s", reverse: false },
  { id: "inner", radius: 31, offset: 0.5, spin: "34s", reverse: true },
];

function Ring({ id, radius, offset, spin, reverse }) {
  const items = skills.filter((s) => s.orbit === id);
  return (
    <div
      aria-hidden
      style={{ "--spin": spin }}
      className={`pointer-events-none absolute inset-0 ${reverse ? "spin-reverse" : "spin"}`}
    >
      <span
        className="absolute rounded-full border-[1px] border-dashed border-brand2/25"
        style={{ inset: `${50 - radius}%` }}
      />
      {items.map((s, i) => {
        const a = offset + (i * 2 * Math.PI) / items.length;
        const { Icon, color } = techIcon(s.icon);
        return (
          // outer span places the tile; inner span counter-rotates so the logo stays upright
          <span
            key={s.name}
            className="absolute w-[10.5%] aspect-square -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${50 + radius * Math.cos(a)}%`,
              top: `${50 + radius * Math.sin(a)}%`,
            }}
          >
            <span
              style={{ "--spin": spin }}
              className={`grid h-[100%] w-[100%] place-items-center rounded-[32%] border-[1px] border-white/15 bg-card/90 shadow-[0_0.5rem_1.75rem_rgba(255,107,0,.28)] ${reverse ? "spin" : "spin-reverse"}`}
            >
              <Icon className="h-[50%] w-[50%]" style={{ color }} />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function Hero() {
  const words = profile.name.split(" ");
  return (
    <section
      id="home"
      className="relative overflow-hidden pl-[max(6vw,env(safe-area-inset-left))] pr-[max(6vw,env(safe-area-inset-right))] pt-[7rem] pb-[3rem] lg:min-h-[52rem] flex items-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-[20%] -top-[25%] w-[45%] aspect-square rounded-full bg-brand/15 blur-[7rem]"
      />
      <div className="relative mx-auto grid w-[100%] max-w-[75rem] items-center gap-[2.5rem] lg:grid-cols-[45%_55%]">
        <div className="order-2 lg:order-1">
          {profile.status && (
            <p className="enter tag flex items-center gap-[0.6rem]">
              <span className="h-[0.5rem] w-[0.5rem] rounded-full bg-brand" />
              {profile.status}
            </p>
          )}
          <h1
            style={{ "--i": 2 }}
            className="enter mt-[1.5rem] font-display text-[3.5rem] sm:text-[5.25rem] xl:text-[7rem] font-bold leading-[0.98] tracking-tighter"
          >
            {words.map((w, i) => (
              <span key={i} className="block">
                {i === words.length - 1 ? (
                  <span className="bg-gradient-to-r from-brand via-brand2 to-[#FFC299] bg-clip-text text-transparent">
                    {w}
                  </span>
                ) : (
                  w
                )}{" "}
              </span>
            ))}
          </h1>
          <p
            style={{ "--i": 4 }}
            className="enter mt-[1.5rem] font-display text-[1.15rem] sm:text-[1.35rem] font-semibold"
          >
            {profile.headline}
          </p>
          <p
            style={{ "--i": 5 }}
            className="enter mt-[1rem] max-w-[31rem] leading-relaxed text-muted text-justify"
          >
            {profile.intro}
          </p>
          <div
            style={{ "--i": 6 }}
            className="enter mt-[2rem] flex flex-wrap gap-[0.75rem]"
          >
            <a href="#projects" className="btn btn-primary">
              <FolderGit2 size={18} />
              View My Projects
            </a>
            {__HAS_RESUME__ ? (
              <a href={profile.resume} download className="btn btn-ghost">
                <Download size={18} />
                Download Resume
              </a>
            ) : (
              <a href="#contact" className="btn btn-ghost">
                <Mail size={18} />
                Contact Me
              </a>
            )}
          </div>
          <div
            style={{ "--i": 7 }}
            className="enter mt-[1.5rem] flex gap-[0.75rem]"
          >
            {socials.map((s) => (
              <SocialIcon key={s.label} {...s} />
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2 relative mx-auto w-[100%] max-w-[40rem] aspect-square">
          {rings.map((r) => (
            <Ring key={r.id} {...r} />
          ))}
          <div className="absolute inset-[28.5%]">
            <Portrait />
          </div>
        </div>
      </div>
    </section>
  );
}
