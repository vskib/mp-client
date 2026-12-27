import { about, education, profile, projects } from "../data/portfolio";
import Lanyard from "./Lanyard";
import Section, { Title } from "./Section";

// Counted from portfolio.js, so they stay true.
const facts = [
  ["3rd year", education.degree],
  [projects.length, "Projects built"],
  [projects.filter((p) => p.demo).length, "Live demos to try"],
  [
    `${education.achievements.filter((a) => a.startsWith("Dean's Lister")).length}×`,
    "Dean's Lister",
  ],
];

export default function About() {
  return (
    <Section id="about">
      <dl className="rise grid grid-cols-2 gap-[0.75rem] lg:grid-cols-4">
        {facts.map(([value, label]) => (
          <div key={label} className="card flex flex-col-reverse justify-end p-[1.25rem] sm:p-[1.5rem]">
            <dt className="mt-[0.75rem] text-[0.95rem] leading-snug text-muted">{label}</dt>
            <dd className="type-head text-[min(6.3vw,2.25rem)] leading-none tracking-[-0.02em] xl:text-[3rem]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-[2rem] lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-[4rem]">
        <div className="lg:pt-[7rem]">
          <div className="rise">
            <Title>
              A student builder who learns by shipping
            </Title>
          </div>
          <div className="mt-[1.75rem] max-w-[38rem] space-y-[1.1rem] leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="rise" style={{ "--i": i }}>
                {p}
              </p>
            ))}
          </div>
          <div className="rise mt-[1.75rem] flex flex-wrap gap-[0.75rem]">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
          </div>
        </div>
        {/* First on phones, so it still hangs from the cards above. */}
        <div className="max-lg:order-first">
          <Lanyard />
          <p className="mt-[1rem] text-center text-[0.9rem] text-muted">
            Drag it to swing, press it to flip.
          </p>
        </div>
      </div>
    </Section>
  );
}
