import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { profile, socials } from "../data/portfolio";
import GlyphField from "./GlyphField";
import Portrait from "./Portrait";

function Role() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(
      () => setI((n) => (n + 1) % profile.roles.length),
      2800,
    );
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <span className="sr-only">{profile.roles.join(", ")}</span>
      <span
        key={i}
        aria-hidden
        className="role inline-block font-semibold text-brand2"
      >
        {profile.roles[i]}
      </span>
    </>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="safe-x relative flex min-h-[100svh] items-center overflow-hidden pb-[4rem] pt-[7rem]"
    >
      <GlyphField />
      <div className="relative mx-auto grid w-[100%] max-w-[72rem] items-center gap-[3rem] lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-[4rem]">
        <div>
          {profile.status && (
            <p className="enter mb-[1.25rem] text-muted">{profile.status}</p>
          )}
          <h1
            style={{ "--i": 1 }}
            className="enter type-name text-[clamp(2.75rem,15vw,6.9rem)] leading-[0.92] tracking-[-0.03em] lg:text-[clamp(4rem,8vw,6.9rem)]"
          >
            {/* A line per word, so the lines stay put when the font arrives. */}
            {profile.name.split(" ").map((word) => (
              <span key={word} className="block">
                {word}{" "}
              </span>
            ))}
          </h1>
          <p
            style={{ "--i": 3 }}
            className="enter mt-[1.75rem] text-[1.2rem] text-muted sm:text-[1.5rem]"
          >
            <Role />{" "}
            <span className="max-sm:block">based in the {profile.location}</span>
          </p>
          <p
            style={{ "--i": 4 }}
            className="enter mt-[1rem] max-w-[33rem] leading-relaxed text-muted"
          >
            {profile.intro}
          </p>
          <div
            style={{ "--i": 5 }}
            className="enter mt-[2rem] flex flex-wrap gap-[0.75rem]"
          >
            <a href="#projects" className="btn btn-primary">
              See my projects
            </a>
            {__HAS_RESUME__ && (
              <a href={profile.resume} download className="btn btn-ghost">
                <Download size={17} aria-hidden />
                Download resume
              </a>
            )}
            <a href="#contact" className="btn btn-ghost">
              Contact me
            </a>
          </div>
          <ul
            style={{ "--i": 6 }}
            className="enter mt-[1rem] flex flex-wrap gap-x-[1.5rem]"
          >
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center gap-[0.25rem] text-[0.92rem] text-muted transition-colors hover:text-fg"
                >
                  {s.label}
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div style={{ "--i": 3 }} className="enter mx-auto w-[100%] max-w-[24rem]">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
