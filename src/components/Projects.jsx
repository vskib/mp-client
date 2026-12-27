import { useEffect, useState } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import { projectFilters, projects } from "../data/portfolio";
import useProjectParam from "../hooks/useProjectParam";
import { loadMotion } from "../lib/loadMotion";
import { onProjectRequest } from "../lib/openProject";
import ProjectDialog from "./ProjectDialog";
import Section from "./Section";
import { Links, Thumb } from "./projectParts";

const ids = projects.map((p) => p.id);

// Wide and narrow cards take turns: 7+5, then 5+7. A last card alone fills its row.
const span = (i, count) =>
  i === count - 1 && i % 2 === 0
    ? "lg:col-span-12"
    : i % 4 === 0 || i % 4 === 3
      ? "lg:col-span-7"
      : "lg:col-span-5";

const Card = ({ p, className, narrow, onOpen }) => (
  <div className={`rise min-w-0 ${className}`}>
    <article
      style={{ "--accent": p.accent }}
      className="card group flex h-[100%] flex-col overflow-hidden transition-colors duration-500 hover:border-[var(--accent)]"
    >
      <button
        data-project={p.id}
        onClick={onOpen}
        aria-label={`View details of ${p.name}`}
        className="relative block h-[15rem] w-[100%] overflow-hidden rounded-t-[1.7rem] bg-[var(--accent)] focus-visible:outline-offset-[-4px] sm:h-[21rem]"
      >
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-white/15 to-black/60"
        />
        <Thumb
          p={p}
          className="absolute left-[7%] top-[12%] !w-[36rem] !max-w-[86%] rounded-[0.8rem] !object-left-top shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-[0.6rem] max-sm:aspect-[16/11] sm:h-[22rem]"
        />
        {p.imageMobile && (
          <img
            src={p.imageMobile}
            alt=""
            loading="lazy"
            className={`${narrow ? "lg:hidden" : ""} absolute right-[5%] top-[30%] w-[6.5rem] rounded-[0.9rem] border-[3px] border-[#111] shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-[1.6rem] sm:w-[9.5rem]`}
          />
        )}
      </button>
      <div className="flex flex-1 flex-col p-[1.25rem] sm:p-[1.75rem]">
        <p className="text-[0.88rem] text-brand2">{p.kind}</p>
        <h3 className="mt-[0.35rem] font-display text-[2.25rem] italic leading-none tracking-[-0.02em] sm:text-[2.75rem]">
          {p.name}
        </h3>
        <p className="mb-[1.5rem] mt-[0.9rem] max-w-[38rem] leading-relaxed text-muted">
          {p.summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-[0.5rem]">
          <button onClick={onOpen} className="btn btn-primary !px-[0.85rem] sm:!px-[1.1rem]">
            {p.caseStudy ? "Case study" : "Details"}
            <span className="sr-only"> of {p.name}</span>
          </button>
          <Links p={p} />
        </div>
      </div>
    </article>
  </div>
);

export default function Projects() {
  const { id, open, close } = useProjectParam(ids);
  // Stays on screen after the address changes, until it has animated out.
  const [shown, setShown] = useState(null);
  if (id && id !== shown) setShown(id);

  const [filter, setFilter] = useState("all");
  const list = projects.filter((p) => filter === "all" || p.tags.includes(filter));
  // The skills section can open a project too. Its card may be filtered out.
  useEffect(
    () =>
      onProjectRequest((next) => {
        setFilter("all");
        open(next);
      }),
    [open],
  );

  return (
    <Section
      id="projects"
      title={
        <>
          Things I've <em>built</em>
        </>
      }
      subtitle="Apps made to solve a real-world problem, and to learn by shipping."
      aside={
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-[0.5rem]">
          {projectFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="chip"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-[1.25rem] lg:grid-cols-12">
        {list.map((p, i) => (
          <Card
            key={p.id}
            p={p}
            className={span(i, list.length)}
            narrow={span(i, list.length).endsWith("5")}
            onOpen={() => open(p.id)}
          />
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
