import { ArrowUpRight, Mail } from "lucide-react";
import { profile, socials } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

const half = Array.from({ length: 3 }, (_, i) => (
  <span key={i} className="flex items-center">
    Let's work together
    <span className="mx-[0.45em] text-[0.7em] text-brand2">✦</span>
  </span>
));

export default function Contact() {
  const ref = useReveal();
  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden py-[5rem]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[15%] w-[min(38rem,100%)] aspect-square -translate-x-1/2 rounded-full bg-brand/30 blur-[7rem]"
      />
      <h2 className="sr-only">Let's work together</h2>
      {/* Two identical halves, moved by exactly one half, so the loop has no seam. */}
      <div aria-hidden className="relative overflow-hidden">
        <div className="marquee flex w-max whitespace-nowrap font-display font-bold uppercase leading-[1.2] tracking-tight text-[clamp(2.5rem,6vw,5.5rem)]">
          <div className="flex">{half}</div>
          <div className="flex">{half}</div>
        </div>
      </div>
      <div className="rise relative mt-[2.5rem] flex flex-col items-center gap-[1.5rem] px-[5vw] text-center">
        <p className="max-w-[34rem] text-[1.1rem] leading-relaxed text-muted">
          Open to internships, collaborations, and learning opportunities. Email
          me or reach out on any of these.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="btn btn-primary max-w-[100%] !px-[1.25rem] text-[clamp(0.75rem,3.4vw,0.95rem)]"
        >
          <Mail size={18} className="shrink-0" aria-hidden />
          <span className="min-w-0 [overflow-wrap:anywhere]">
            {profile.email}
          </span>
        </a>
        <ul className="flex flex-wrap justify-center gap-[0.6rem]">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost !px-[1.1rem] !py-[0.55rem] !text-[0.85rem]"
              >
                {s.label}
                <ArrowUpRight size={15} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
