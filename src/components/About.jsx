import { about } from "../data/portfolio";
import Section from "./Section";
import useTyped from "../hooks/useTyped";

const code = `const developer = {
  studying: "BS Information Technology",
  focus: ["React", "Node.js", "PostgreSQL"],
  learning: true,
  buildNext() {
    return "something useful";
  },
};`;

function Terminal() {
  const [ref, count] = useTyped(code);
  return (
    <div ref={ref} className="rise min-w-0" aria-hidden>
      <div className="card relative overflow-hidden bg-bg2">
        <div className="absolute -right-[15%] -bottom-[35%] w-[65%] aspect-square rounded-full bg-brand/25 blur-[4rem]" />
        <div className="relative flex items-center gap-[0.5rem] px-[1.5rem] pt-[1.5rem]">
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <span
              key={c}
              className="w-[0.75rem] h-[0.75rem] rounded-full"
              style={{ background: c }}
            />
          ))}
          <span className="ml-[0.75rem] font-mono text-[0.8rem] text-muted">
            developer.js
          </span>
        </div>
        <pre className="relative overflow-x-auto p-[1.5rem] pb-[2rem] font-mono text-[0.75rem] sm:text-[0.85rem] leading-[2] text-[#C9C9C9]">
          {/* The untyped part stays in the layout, so the box never resizes. */}
          <code>
            {code.slice(0, count)}
            <span className="caret" />
            <span className="invisible">{code.slice(count)}</span>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Section id="about" tag="About Me" title={about.headline}>
      <div className="grid gap-[2.5rem] lg:grid-cols-[52%_43%] lg:justify-between items-start">
        <div className="space-y-[1.25rem] leading-relaxed text-muted text-justify">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="rise" style={{ "--i": i }}>
              {p}
            </p>
          ))}
        </div>
        <Terminal />
      </div>
    </Section>
  );
}
