import { skillGroups } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import techIcon from "./techIcons";

const skills = skillGroups.flatMap((g) => g.items);
const tilts = [-7, 4, -4, 8, 6, -6, 5, -7, 6, 3];

export default function Skills() {
  const ref = useReveal();
  return (
    <section
      id="skills"
      ref={ref}
      className="relative overflow-hidden px-[5vw] py-[4rem] lg:py-0 lg:h-[46rem] lg:grid lg:place-items-center"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 w-[min(32rem,90%)] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/20 blur-[6rem]"
      />
      <header className="rise relative text-center">
        <p className="tag mx-auto mb-[1rem]">Stack</p>
        <h2 className="font-display text-[2.25rem] md:text-[3.5rem] font-semibold leading-[1.15] tracking-tight">
          Technical Skills
        </h2>
        <p className="mx-auto mt-[0.75rem] max-w-[22rem] text-muted leading-relaxed text-justify">
          The tools and technologies I use to build and learn.
        </p>
      </header>

      {/* Phones and tablets: a wrapped cluster. Desktop: spread on an ellipse around the heading. */}
      <ul className="relative mt-[2.5rem] flex flex-wrap justify-center gap-[0.75rem] lg:mt-0 lg:block lg:absolute lg:inset-y-0 lg:left-1/2 lg:w-[min(75rem,92%)] lg:-translate-x-1/2 lg:pointer-events-none">
        {skills.map((s, i) => {
          const { Icon, color } = techIcon(s.icon);
          const a = -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / skills.length;
          return (
            <li
              key={s.name}
              style={{
                "--x": `${50 + 42 * Math.cos(a)}%`,
                "--y": `${50 + 41 * Math.sin(a)}%`,
                "--tilt": `${tilts[i % tilts.length]}deg`,
              }}
              className="lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rotate-[var(--tilt)] lg:pointer-events-auto"
            >
              <span
                style={{
                  "--bob": `${2.2 + (i % 3) * 0.7}s`,
                  "--bob-delay": `${-i * 0.6}s`,
                  "--amp": `${6 + (i % 3) * 3}px`,
                }}
                className="bob block"
              >
                <span className="flex items-center gap-[0.65rem] whitespace-nowrap rounded-full border-[1px] border-white/10 bg-card py-[0.65rem] pl-[0.8rem] pr-[1.2rem] text-[0.9rem] font-medium shadow-[0_0.875rem_2rem_rgba(255,107,0,.2)] transition duration-300 hover:scale-110 hover:border-brand">
                  <Icon size={22} style={{ color }} aria-hidden />
                  {s.name}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
