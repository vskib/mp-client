// Pieces shared by the project cards and the project dialog.
import { ArrowUpRight, Github } from "lucide-react";

export const Thumb = ({ p, className = "" }) => (
  <img
    src={p.image}
    draggable={false} // the browser's own image drag would stop the sheet's
    alt={`${p.name} preview`}
    className={`w-[100%] object-cover object-top ${className}`}
    loading="lazy"
  />
);

export const Badges = ({ items }) => (
  <ul className="flex flex-wrap gap-[0.4rem]">
    {items.map((t) => (
      <li
        key={t}
        className="rounded-full border-[1px] border-line px-[0.75rem] py-[0.2rem] text-[0.82rem] text-muted"
      >
        {t}
      </li>
    ))}
  </ul>
);

export const Features = ({ items }) => (
  <ul className="list-disc space-y-[0.3rem] pl-[1.1rem] text-[0.95rem] text-muted marker:text-brand">
    {items.map((f) => (
      <li key={f}>{f}</li>
    ))}
  </ul>
);

export const Links = ({ p }) => (
  <>
    {p.demo && (
      <a
        href={p.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost !px-[0.85rem] sm:!px-[1.1rem]"
      >
        Live demo
        <ArrowUpRight size={15} aria-hidden className="max-sm:hidden" />
      </a>
    )}
    {p.github && (
      <a
        href={p.github}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost !px-[0.85rem] sm:!px-[1.1rem]"
      >
        <Github size={15} aria-hidden className="max-sm:hidden" />
        GitHub
      </a>
    )}
  </>
);
