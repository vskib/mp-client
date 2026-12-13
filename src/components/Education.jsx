import { Award, BadgeCheck, ExternalLink, GraduationCap } from "lucide-react";
import { education as e } from "../data/portfolio";
import Section from "./Section";

export default function Education() {
  return (
    <Section
      id="education"
      title="Education"
      subtitle="My academic journey so far."
    >
      <ol className="timeline relative ml-[1.25rem] pl-[2rem]">
        <li className="relative">
          <span
            aria-hidden
            className="absolute -left-[2.75rem] top-[1.25rem] grid place-items-center w-[1.5rem] h-[1.5rem] rounded-full bg-brand text-bg ring-[0.5rem] ring-bg"
          >
            <GraduationCap size={14} />
          </span>

          <div className="grid gap-[1.5rem] lg:grid-cols-[1.4fr_1fr]">
            <div
              style={{ "--i": 1 }}
              className="rise card p-[1.5rem] md:p-[2rem]"
            >
              <p className="text-[0.9rem] text-brand2 font-medium">
                {e.period} · {e.status}
              </p>
              <h3 className="mt-[0.75rem] font-display text-[1.35rem] font-semibold">
                {e.degree}
              </h3>
              <p className="mt-[0.5rem] text-muted">{e.school}</p>

              {e.coursework.length > 0 && (
                <p className="mt-[1rem] text-muted">
                  Relevant coursework: {e.coursework.join(", ")}
                </p>
              )}

              {e.achievements.length > 0 && (
                <>
                  <h4 className="mt-[1.5rem] font-medium">Achievements</h4>
                  <ul className="mt-[0.75rem] space-y-[0.6rem]">
                    {e.achievements.map((a) => (
                      <li
                        key={a}
                        className="flex items-center gap-[0.75rem] rounded-[1rem] border-[1px] border-brand/30 bg-brand/10 px-[1rem] py-[0.7rem]"
                      >
                        <Award
                          size={20}
                          className="shrink-0 text-brand2"
                          aria-hidden
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {e.certifications.map((c, i) => (
              <div
                key={c.name}
                style={{ "--i": i + 3 }}
                className="rise card p-[1.5rem] md:p-[2rem]"
              >
                <BadgeCheck size={32} className="text-brand2" aria-hidden />
                <p className="mt-[1rem] text-[0.9rem] text-muted">
                  Certification
                </p>
                <h3 className="mt-[0.25rem] font-display text-[1.2rem] font-semibold leading-snug">
                  {c.name}
                </h3>
                <p className="mt-[0.75rem] text-[0.95rem] text-muted">
                  {c.issuer}
                </p>
                <p className="mt-[0.25rem] text-[0.95rem] text-muted">
                  {c.date}
                </p>
                {(c.credentialUrl || c.issuerUrl) && (
                  <a
                    href={c.credentialUrl || c.issuerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-[1rem] inline-flex items-center gap-[0.35rem] text-[0.95rem] text-brand2 hover:underline underline-offset-4"
                  >
                    {c.credentialUrl ? "View certificate" : "Visit issuer"}
                    <ExternalLink size={14} aria-hidden />
                  </a>
                )}
              </div>
            ))}
          </div>
        </li>
      </ol>
    </Section>
  );
}
