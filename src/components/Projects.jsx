import { useEffect, useRef, useState } from "react";
import {
  Github,
  ExternalLink,
  X,
  FolderCode,
  ArrowUpRight,
} from "lucide-react";
import { projects } from "../data/portfolio";
import useProjectParam from "../hooks/useProjectParam";
import Section from "./Section";

const ids = projects.map((p) => p.id);

const Thumb = ({ p, className = "" }) =>
  p.image ? (
    <img
      src={p.image}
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

const Badges = ({ items, compact = false }) => (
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

const Features = ({ items }) => (
  <ul className="list-disc pl-[1.1rem] text-[0.95rem] text-muted space-y-[0.3rem] marker:text-brand">
    {items.map((f) => (
      <li key={f}>{f}</li>
    ))}
  </ul>
);

const Links = ({ p, compact = false }) => (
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

function Modal({ p, onClose }) {
  const panel = useRef(null);
  const [closing, setClosing] = useState(false);
  const close = () => setClosing(true);

  // Let the exit transition finish before unmounting.
  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(onClose, 180);
    return () => clearTimeout(t);
  }, [closing, onClose]);

  // Keep keyboard focus inside the dialog, then return it to the project's card.
  useEffect(() => {
    const fromCard = history.state?.project;
    panel.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const items = panel.current.querySelectorAll("a[href], button");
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
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      // A direct link opens the project without passing its card, so scroll there.
      document
        .querySelector(`[data-project="${p.id}"]`)
        ?.focus({ preventScroll: fromCard });
    };
  }, [p.id]);

  return (
    <div
      className={`dialog-backdrop ${closing ? "closing" : ""} fixed inset-0 z-[60] grid place-items-center bg-black/70 backdrop-blur-sm p-[4%]`}
      onClick={close}
    >
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        onClick={(e) => e.stopPropagation()}
        className="dialog-panel card w-[100%] max-w-[44rem] max-h-[90vh] overflow-y-auto focus:outline-none"
      >
        <div className="relative">
          <Thumb p={p} className="h-[12rem] sm:h-[18rem]" />
          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-[1rem] right-[1rem] grid place-items-center w-[2.5rem] h-[2.5rem] rounded-full bg-bg/90 border-[1px] border-line hover:border-brand"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-[6%] space-y-[1.25rem]">
          <h3 className="font-display text-[1.6rem] font-semibold">{p.name}</h3>
          <p className="text-[1rem] leading-relaxed text-muted text-justify">{p.details}</p>
          {p.imageNote && (
            <p className="text-[0.85rem] text-muted">{p.imageNote}</p>
          )}
          {p.caseStudy?.map((s) => (
            <div key={s.title}>
              <h4 className="mb-[0.5rem] font-medium">{s.title}</h4>
              <p className="text-[0.95rem] leading-relaxed text-muted text-justify">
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
          <Links p={p} />
        </div>
      </div>
    </div>
  );
}

const Card = ({ p, i, onOpen }) => {
  const flip = i % 2 === 1;
  const accent = p.accent || "#FF6B00";
  return (
    <div className="rise">
      <article
        style={{ "--accent": accent }}
        className={`card group grid overflow-hidden p-[0.5rem] sm:p-[0.75rem] lg:items-center transition duration-500 hover:border-[var(--accent)] ${flip ? "lg:grid-cols-[43%_57%]" : "lg:grid-cols-[57%_43%]"}`}
      >
        <button
          data-project={p.id}
          onClick={onOpen}
          aria-label={`View details of ${p.name}`}
          className={`relative block w-[100%] aspect-[16/9] lg:aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-bg2 ${flip ? "lg:order-2" : ""}`}
        >
          <span
            aria-hidden
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 60% 40%, ${accent}, transparent 75%)`,
            }}
          />
          <Thumb
            p={p}
            className="absolute left-[6%] top-[15%] !w-[82%] aspect-[16/10] rounded-[0.75rem] border-[1px] border-white/15 shadow-2xl -rotate-3 transition-transform duration-700 ease-out group-hover:-rotate-1 group-hover:scale-[1.03]"
          />
          {p.imageMobile && (
            <img
              src={p.imageMobile}
              alt=""
              loading="lazy"
              className="absolute right-[5%] top-[19%] w-[25%] rounded-[1rem] border-[1px] border-white/20 shadow-2xl rotate-6 transition-transform duration-700 ease-out group-hover:rotate-3 group-hover:-translate-y-[0.75rem]"
            />
          )}
        </button>
        <div className="space-y-[0.5rem] p-[0.55rem] sm:space-y-[0.75rem] sm:p-[1.15rem] sm:py-[1.25rem] lg:space-y-[1.25rem] lg:p-[2rem]">
          <p className="hidden lg:block font-mono text-[0.85rem] text-brand2">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="font-display text-[1.25rem] sm:text-[2rem] lg:text-[2.6rem] font-semibold leading-tight tracking-tight">
            {p.name}
          </h3>
          <p className="text-[0.8rem] leading-snug text-muted text-justify line-clamp-2 sm:text-base sm:leading-relaxed lg:line-clamp-none">
            {p.summary}
          </p>
          <ul className="hidden lg:block space-y-[0.55rem] text-[0.9rem]">
            {p.features.slice(0, 4).map((f) => (
              <li key={f} className="flex gap-[0.65rem]">
                <span aria-hidden className="text-brand2">
                  ✦
                </span>
                {f}
              </li>
            ))}
          </ul>
          <Badges items={p.stack} compact />
          <div className="flex flex-wrap items-center gap-x-[0.75rem] gap-y-[0.5rem]">
            <Links p={p} compact />
            <button
              onClick={onOpen}
              className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-[0.25rem] text-[0.8rem] sm:text-[0.95rem] text-brand2 hover:underline underline-offset-4"
            >
              <span className="sm:hidden">Details</span>
              <span className="hidden sm:inline">
                {p.caseStudy ? "Read the case study" : `Read more about ${p.name}`}
              </span>
              <ArrowUpRight size={14} aria-hidden />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

export default function Projects() {
  const { id, open, close } = useProjectParam(ids);
  const sel = projects.find((p) => p.id === id);
  return (
    <Section
      id="projects"
      tag="Work"
      title={projects.length > 1 ? "Featured Projects" : "Featured Project"}
      subtitle="Built to solve a real-world problem, and to learn by shipping."
    >
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-1 gap-[1rem] lg:gap-[1.75rem]">
        {projects.map((p, i) => (
          <Card key={p.id} p={p} i={i} onOpen={() => open(p.id)} />
        ))}
      </div>
      {sel && <Modal key={id} p={sel} onClose={close} />}
    </Section>
  );
}
