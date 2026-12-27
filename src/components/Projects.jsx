import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LazyMotion, MotionConfig } from "motion/react";
import { projects } from "../data/portfolio";
import useProjectParam from "../hooks/useProjectParam";
import { loadMotion } from "../lib/loadMotion";
import ProjectDialog from "./ProjectDialog";
import Section from "./Section";
import { Badges, Links, Thumb } from "./projectParts";

const ids = projects.map((p) => p.id);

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
  // Stays on screen after the address changes, until it has animated out.
  const [shown, setShown] = useState(null);
  if (id && id !== shown) setShown(id);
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
      <LazyMotion features={loadMotion} strict>
        <MotionConfig reducedMotion="user">
          {shown && (
            <ProjectDialog
              key={shown}
              p={projects.find((p) => p.id === shown)}
              open={id === shown}
              onClose={close}
              onReopen={() => open(shown)}
              onExited={() => setShown(null)}
            />
          )}
        </MotionConfig>
      </LazyMotion>
    </Section>
  );
}
