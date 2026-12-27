// Pieces shared by the project cards and the project dialog.
import { Github, ExternalLink, FolderCode } from "lucide-react";

export const Thumb = ({ p, className = "" }) =>
  p.image ? (
    <img
      src={p.image}
      draggable={false} // the browser's own image drag would stop the sheet's
      alt={`${p.name} preview`}
      className={`w-[100%] object-cover object-top ${className}`}
      loading="lazy"
    />
  ) : (
    <div
      className={`w-[100%] grid place-items-center bg-gradient-to-br from-brand/25 via-bg2 to-bg ${className}`}
      role="img"
      aria-label={`${p.name} preview placeholder`}
    >
      <FolderCode size={44} className="text-brand2/70" />
    </div>
  );

export const Badges = ({ items, compact = false }) => (
  <ul
    className={`flex flex-wrap ${compact ? "gap-[0.3rem] sm:gap-[0.5rem]" : "gap-[0.5rem]"}`}
  >
    {items.map((t, i) => (
      <li
        key={t}
        className={`rounded-full bg-brand/10 text-brand2 border-[1px] border-brand/30 ${compact ? "px-[0.5rem] py-[0.1rem] text-[0.68rem] sm:px-[0.75rem] sm:py-[0.2rem] sm:text-[0.8rem]" : "px-[0.75rem] py-[0.2rem] text-[0.8rem]"} ${compact && i > 1 ? "hidden sm:list-item" : ""}`}
      >
        {t}
      </li>
    ))}
  </ul>
);

export const Features = ({ items }) => (
  <ul className="list-disc pl-[1.1rem] text-[0.95rem] text-muted space-y-[0.3rem] marker:text-brand">
    {items.map((f) => (
      <li key={f}>{f}</li>
    ))}
  </ul>
);

export const Links = ({ p, compact = false }) => (
  <div
    className={`flex flex-wrap ${compact ? "gap-[0.5rem] text-[0.72rem] sm:gap-[0.75rem] sm:text-[0.9rem]" : "gap-[0.75rem] text-[0.9rem]"}`}
  >
    {p.demo && (
      <a
        href={p.demo}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-primary ${compact ? "min-h-[44px] sm:min-h-0 !px-[0.55rem] !py-[0.3rem] sm:!px-[1.5rem] sm:!py-[0.5rem]" : "!py-[0.5rem]"}`}
      >
        <ExternalLink size={16} />
        Live demo
      </a>
    )}
    {p.github && (
      <a
        href={p.github}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-ghost ${compact ? "min-h-[44px] sm:min-h-0 !px-[0.55rem] !py-[0.3rem] sm:!px-[1.5rem] sm:!py-[0.5rem]" : "!py-[0.5rem]"}`}
      >
        <Github size={16} />
        GitHub
      </a>
    )}
    {!p.github && !p.demo && (
      <span className={`text-muted ${compact ? "hidden sm:inline" : ""}`}>
        Repository and demo links will be added soon.
      </span>
    )}
  </div>
);
