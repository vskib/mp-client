import { useEffect, useRef, useState } from "react";
import {
  Github,
  ExternalLink,
  X,
  FolderCode,
  ArrowUpRight,
} from "lucide-react";
import { projects } from "../data/portfolio";
import Section from "./Section";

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

const Badges = ({ items }) => (
  <ul className="flex flex-wrap gap-[0.5rem]">
    {items.map((t) => (
      <li
        key={t}
        className="rounded-full bg-brand/10 text-brand2 border-[1px] border-brand/30 px-[0.75rem] py-[0.2rem] text-[0.8rem]"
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

const Links = ({ p }) => (
  <div className="flex flex-wrap gap-[0.75rem] text-[0.9rem]">
    {p.demo && (
      <a
        href={p.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary !py-[0.5rem]"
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
        className="btn btn-ghost !py-[0.5rem]"
      >
        <Github size={16} />
        GitHub
      </a>
    )}
    {!p.github && !p.demo && (
      <span className="text-muted">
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

  // Keep keyboard focus inside the dialog, then return it to the opener.
  useEffect(() => {
    const opener = document.activeElement;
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
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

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
          <p className="text-[1rem] leading-relaxed text-muted">{p.details}</p>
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

const Card = ({ p, i, onOpen }) => (
  <div className="rise" style={{ "--i": i % 2 }}>
    <article className="card group h-[100%] flex flex-col overflow-hidden p-[0.75rem] transition duration-300 hover:-translate-y-[0.35rem] hover:border-brand/70 hover:shadow-[0_1.5rem_3rem_-1.5rem_rgba(255,107,0,.4)]">
      <button
        onClick={onOpen}
        aria-label={`View details of ${p.name}`}
        className="relative block w-[100%] aspect-[56/39] overflow-hidden rounded-[1.4rem] bg-[#1B0E05]"
      >
        <span
          aria-hidden
          className="absolute left-[25%] top-[10%] w-[60%] aspect-square rounded-full bg-brand/45 blur-[4rem]"
        />
        <Thumb
          p={p}
          className="absolute left-[6%] top-[13%] !w-[84%] aspect-[16/10] rounded-[0.75rem] border-[1px] border-white/15 -rotate-3 transition-transform duration-700 ease-out group-hover:-rotate-1 group-hover:scale-[1.04]"
        />
        {p.imageMobile && (
          <img
            src={p.imageMobile}
            alt=""
            loading="lazy"
            className="absolute right-[4%] top-[25%] w-[24%] rounded-[1rem] border-[1px] border-white/15 shadow-2xl rotate-6 transition-transform duration-700 ease-out group-hover:rotate-3 group-hover:-translate-y-[0.75rem]"
          />
        )}
      </button>
      <div className="flex flex-1 flex-col gap-[1.15rem] p-[1.15rem] pt-[1.75rem]">
        <h3 className="font-display text-[1.75rem] sm:text-[2.25rem] font-semibold leading-tight tracking-tight">
          {p.name}
        </h3>
        <p className="leading-relaxed text-muted">{p.summary}</p>
        <Badges items={p.stack} />
        <div className="mt-auto space-y-[1rem] pt-[0.25rem]">
          <Links p={p} />
          <button
            onClick={onOpen}
            className="inline-flex items-center gap-[0.35rem] text-[0.95rem] text-brand2 hover:underline underline-offset-4"
          >
            Read more about {p.name}
            <ArrowUpRight size={16} aria-hidden />
          </button>
        </div>
      </div>
    </article>
  </div>
);

export default function Projects() {
  const [sel, setSel] = useState(null);
  return (
    <Section
      id="projects"
      tag="Work"
      title={projects.length > 1 ? "Featured Projects" : "Featured Project"}
      subtitle="Built to solve a real-world problem, and to learn by shipping."
    >
      <div className="grid gap-[1.5rem] md:grid-cols-2">
        {projects.map((p, i) => (
          <Card key={p.id} p={p} i={i} onOpen={() => setSel(p)} />
        ))}
      </div>
      {sel && <Modal p={sel} onClose={() => setSel(null)} />}
    </Section>
  );
}
