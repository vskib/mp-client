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

// The first project in portfolio.js gets the full-width showcase. So does the
// second when there are only two, since a lone card would leave half a row empty.
const Showcase = ({ p, onOpen }) => (
  <article className="rise card group overflow-hidden md:col-span-2 grid lg:grid-cols-[58%_42%] transition-colors duration-300 hover:border-brand/70">
    <button
      onClick={onOpen}
      aria-label={`View details of ${p.name}`}
      className="relative block overflow-hidden bg-gradient-to-br from-brand/30 via-bg2 to-bg2 p-[6%] pb-0 lg:pr-0 min-h-[15rem] sm:min-h-[24rem]"
    >
      <Thumb
        p={p}
        className="absolute left-[6%] top-[12%] !w-[88%] lg:!w-[100%] aspect-[16/10] rounded-[0.75rem] shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-[0.5rem]"
      />
      {p.imageMobile && (
        <img
          src={p.imageMobile}
          alt={`${p.name} on a phone`}
          loading="lazy"
          className="absolute right-[7%] top-[30%] w-[24%] rounded-[1rem] border-[4px] border-bg shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-[1.5rem]"
        />
      )}
    </button>
    <div className="p-[8%] space-y-[1.25rem]">
      <h3 className="font-display text-[1.75rem] font-semibold leading-snug">
        {p.name}
      </h3>
      <p className="leading-relaxed text-muted">{p.summary}</p>
      <Features items={p.features} />
      <Badges items={p.stack} />
      <Links p={p} />
      <button
        onClick={onOpen}
        className="inline-flex items-center gap-[0.35rem] text-[0.95rem] text-brand2 hover:underline underline-offset-4"
      >
        Read more about {p.name}
        <ArrowUpRight size={16} aria-hidden />
      </button>
    </div>
  </article>
);

const Card = ({ p, i, onOpen }) => (
  <article
    style={{ "--i": i % 2 }}
    className="rise card group overflow-hidden transition duration-300 hover:-translate-y-[0.35rem] hover:border-brand/70 hover:shadow-[0_1.5rem_3rem_-1.5rem_rgba(255,107,0,.35)]"
  >
    <button
      onClick={onOpen}
      className="block w-[100%] text-left"
      aria-label={`View details of ${p.name}`}
    >
      <Thumb
        p={p}
        className="h-[12rem] transition-[object-position] duration-1000 ease-in-out group-hover:object-bottom"
      />
      <div className="p-[6%] space-y-[1rem]">
        <div className="flex items-start justify-between gap-[1rem]">
          <h3 className="font-display text-[1.25rem] font-semibold leading-snug">
            {p.name}
          </h3>
          <ArrowUpRight className="shrink-0 text-muted transition duration-300 group-hover:text-brand2 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]" />
        </div>
        <p className="text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
        <Badges items={p.stack} />
      </div>
    </button>
    <div className="px-[6%] pb-[6%]">
      <Links p={p} />
    </div>
  </article>
);

export default function Projects() {
  const [sel, setSel] = useState(null);
  const showcased = projects.length === 2 ? 2 : 1;
  const rest = projects.slice(showcased);
  return (
    <Section
      id="projects"
      title={projects.length > 1 ? "Featured Projects" : "Featured Project"}
      subtitle="Built to solve a real-world problem, and to learn by shipping."
    >
      <div className="grid gap-[1.5rem] md:grid-cols-2">
        {projects.slice(0, showcased).map((p) => (
          <Showcase key={p.id} p={p} onOpen={() => setSel(p)} />
        ))}
        {rest.map((p, i) => (
          <Card key={p.id} p={p} i={i} onOpen={() => setSel(p)} />
        ))}
      </div>
      {sel && <Modal p={sel} onClose={() => setSel(null)} />}
    </Section>
  );
}
