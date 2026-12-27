import { useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { projects, skillGroups } from "../data/portfolio";
import { requestProject } from "../lib/openProject";
import Section from "./Section";
import techIcon from "./techIcons";

const all = skillGroups.flatMap((g) =>
  g.items.map((s) => ({
    ...s,
    group: g.title,
    usedIn: projects.filter((p) => s.stack && p.stack.includes(s.stack)),
  })),
);

const Row = ({ hidden }) => (
  <ul aria-hidden={hidden} className="flex">
    {all.map((s) => {
      const { Icon, color } = techIcon(s.icon);
      return (
        <li
          key={s.name}
          className="flex items-center gap-[0.75rem] px-[1.75rem] text-[1.1rem] text-muted"
        >
          <Icon size={26} style={{ color }} aria-hidden />
          <span className="whitespace-nowrap">{s.name}</span>
        </li>
      );
    })}
  </ul>
);

const tile =
  "card relative flex h-[100%] w-[100%] gap-[0.9rem] max-sm:flex-col sm:items-center sm:gap-[1rem] !rounded-[1.25rem] p-[1.1rem] text-left";

function Tool({ s, onOpen }) {
  const { Icon, color } = techIcon(s.icon);
  const count = s.usedIn.length;
  const body = (
    <>
      <span className="grid h-[3rem] w-[3rem] shrink-0 place-items-center rounded-[0.9rem] bg-fg/[0.06]">
        <Icon size={24} style={{ color }} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block font-medium">{s.name}</span>
        <span className="block text-[0.88rem] text-muted">
          {count
            ? `Used in ${count} ${count === 1 ? "project" : "projects"}`
            : s.group}
        </span>
      </span>
    </>
  );
  if (!count) return <div className={tile}>{body}</div>;
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`${tile} group transition duration-300 hover:-translate-y-[3px] hover:border-brand`}
    >
      {body}
      <ArrowUpRight
        size={18}
        aria-hidden
        className="ml-auto shrink-0 text-muted transition max-sm:absolute max-sm:right-[1rem] max-sm:top-[1rem] group-hover:text-brand2"
      />
    </button>
  );
}

export default function Skills() {
  const [group, setGroup] = useState("All");
  const [tool, setTool] = useState(null);
  const box = useRef(null);
  const show = (s) => {
    setTool(s);
    box.current.showModal();
  };
  const go = (id) => {
    box.current.close();
    requestProject(id);
  };

  return (
    <>
      <div className="marquee-box fade-x overflow-hidden border-y-[1px] border-line py-[1.75rem]">
        <div className="marquee">
          <Row />
          <Row hidden />
        </div>
      </div>
      <Section
        id="skills"
        title={
          <>
            Tools I <em>build</em> with
          </>
        }
        subtitle="Pick a tool to see the projects I used it in."
        aside={
          <div role="group" aria-label="Filter tools" className="flex flex-wrap gap-[0.5rem]">
            {["All", ...skillGroups.map((g) => g.title)].map((t) => (
              <button
                key={t}
                type="button"
                className="chip"
                aria-pressed={group === t}
                onClick={() => setGroup(t)}
              >
                {t}
              </button>
            ))}
          </div>
        }
      >
        <ul className="grid grid-cols-2 gap-[0.75rem] lg:grid-cols-4">
          {all
            .filter((s) => group === "All" || s.group === group)
            .map((s, i) => (
              <li key={s.name} className="rise" style={{ "--i": i % 4 }}>
                <Tool s={s} onOpen={() => show(s)} />
              </li>
            ))}
        </ul>
      </Section>

      {/* A click on the dialog itself, not its content, is a click outside it. */}
      <dialog
        ref={box}
        aria-labelledby="tool-name"
        onClick={(e) => e.target === e.currentTarget && box.current.close()}
        className="tool-dialog card m-auto w-[min(92vw,30rem)] p-0 text-fg"
      >
        {tool && (
          <div className="p-[1.5rem]">
            <div className="flex items-start justify-between gap-[1rem]">
              <div>
                <p className="text-[0.9rem] text-muted">{tool.group}</p>
                <h3
                  id="tool-name"
                  className="font-display text-[2.5rem] italic leading-none"
                >
                  {tool.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close tool"
                onClick={() => box.current.close()}
                className="grid h-[2.75rem] w-[2.75rem] shrink-0 place-items-center rounded-full border-[1px] border-line hover:border-brand"
              >
                <X size={18} />
              </button>
            </div>
            <ul className="mt-[1.5rem] space-y-[0.5rem]">
              {tool.usedIn.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(p.id)}
                    className="flex w-[100%] items-center gap-[1rem] rounded-[1rem] border-[1px] border-line p-[0.6rem] text-left transition-colors hover:border-brand"
                  >
                    <img
                      src={p.image}
                      alt=""
                      className="h-[3.25rem] w-[5rem] rounded-[0.6rem] object-cover object-left-top"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{p.name}</span>
                      <span className="block text-[0.88rem] text-muted">{p.kind}</span>
                    </span>
                    <ArrowUpRight size={18} aria-hidden className="mr-[0.5rem] text-muted" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </>
  );
}
