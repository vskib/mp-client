import { ArrowUpRight, Award, BadgeCheck, GraduationCap, Target } from "lucide-react";
import { about, education as e } from "../data/portfolio";
import Section from "./Section";

const cards = [
  {
    Icon: GraduationCap,
    label: e.school,
    when: e.period,
    title: e.degree,
    lines: [
      e.status,
      ...(e.coursework.length ? [`Coursework: ${e.coursework.join(", ")}`] : []),
    ],
  },
  {
    Icon: Award,
    label: "Academic honors",
    title: "Dean's Lister",
    lines: e.achievements.map((a) => a.replace("Dean's Lister – ", "")),
  },
  ...e.certifications.map((c) => ({
    Icon: BadgeCheck,
    label: "Certification",
    when: c.date,
    title: c.name,
    lines: [c.issuer],
    href: c.credentialUrl || c.issuerUrl,
    link: c.credentialUrl ? "View certificate" : "Visit issuer",
  })),
  { Icon: Target, label: "Goals", title: "What I'm working toward", lines: about.goals },
];

export default function Education() {
  return (
    <Section
      id="education"
      title={
        <>
          Education and <em>milestones</em>
        </>
      }
    >
      {/* Each card sticks a little lower than the one before, so they pile up. */}
      <ol className="space-y-[1.25rem]">
        {cards.map(({ Icon, ...c }, i) => (
          <li
            key={c.title}
            className="card sticky min-h-[15rem] p-[1.5rem] shadow-[0_-1.5rem_3rem_-1.5rem_rgb(0_0_0/var(--shade))] sm:p-[2.25rem]"
            style={{ top: `calc(5.5rem + ${i * 0.9}rem)` }}
          >
            <div className="flex flex-wrap items-center justify-between gap-[0.5rem] text-[0.95rem] text-muted">
              <span className="flex items-center gap-[0.6rem]">
                <Icon size={19} aria-hidden className="shrink-0 text-brand2" />
                {c.label}
              </span>
              {c.when && <span>{c.when}</span>}
            </div>
            <h3 className="mt-[1rem] font-display text-[2rem] italic leading-[1.05] tracking-[-0.02em] sm:text-[2.9rem]">
              {c.title}
            </h3>
            <ul className="mt-[1.25rem] space-y-[0.3rem] text-muted">
              {c.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {c.href && (
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-[1.25rem]"
              >
                {c.link}
                <ArrowUpRight size={15} aria-hidden />
              </a>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
