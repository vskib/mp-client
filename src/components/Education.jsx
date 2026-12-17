import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import { education as e } from "../data/portfolio";
import Section from "./Section";

const lift =
  "card h-[100%] p-[1.5rem] transition duration-300 hover:-translate-y-[0.35rem] hover:border-brand/70";

export default function Education() {
  return (
    <Section
      id="education"
      tag={`${e.period}  ·  ${e.status}`}
      title={e.degree}
      subtitle={e.school}
    >
      {e.coursework.length > 0 && (
        <p className="rise mb-[1.5rem] text-muted">
          Relevant coursework: {e.coursework.join(", ")}
        </p>
      )}
      <ul className="grid gap-[1.25rem] sm:grid-cols-2 lg:grid-cols-4">
        {e.achievements.map((a, i) => {
          const [title, ...rest] = a.split(" – ");
          return (
            <li key={a} className="rise" style={{ "--i": i }}>
              <div className={lift}>
                <Award size={32} className="text-brand2" aria-hidden />
                <h3 className="mt-[1rem] font-display text-[1.15rem] font-semibold leading-snug">
                  {title}
                </h3>
                {rest.length > 0 && (
                  <p className="mt-[0.5rem] text-[0.9rem] text-muted">
                    {rest.join(" – ")}
                  </p>
                )}
              </div>
            </li>
          );
        })}
        {e.certifications.map((c, i) => (
          <li
            key={c.name}
            className="rise"
            style={{ "--i": e.achievements.length + i }}
          >
            <div
              className={`${lift} bg-gradient-to-br from-brand/25 via-card to-card`}
            >
              <BadgeCheck size={32} className="text-brand2" aria-hidden />
              <h3 className="mt-[1rem] font-display text-[1.15rem] font-semibold leading-snug">
                {c.name}
              </h3>
              <p className="mt-[0.5rem] text-[0.9rem] text-muted">
                {c.issuer} · {c.date}
              </p>
              {(c.credentialUrl || c.issuerUrl) && (
                <a
                  href={c.credentialUrl || c.issuerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-[1rem] inline-flex items-center gap-[0.35rem] text-[0.9rem] text-brand2 hover:underline underline-offset-4"
                >
                  {c.credentialUrl ? "View certificate" : "Visit issuer"}
                  <ExternalLink size={14} aria-hidden />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
