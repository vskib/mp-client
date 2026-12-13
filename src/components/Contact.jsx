import { ArrowUpRight, Facebook, Github, Linkedin, Mail } from "lucide-react";
import { profile, socials } from "../data/portfolio";
import Section from "./Section";

const icons = { github: Github, linkedin: Linkedin, facebook: Facebook };

const arrow =
  "shrink-0 text-muted transition duration-300 group-hover:text-brand2 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]";

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Let's work together"
      subtitle="Open to internships, collaborations, and learning opportunities. Email me or reach out on any of these."
    >
      <div className="grid gap-[1.5rem] md:grid-cols-3">
        <a
          href={`mailto:${profile.email}`}
          className="rise card group relative overflow-hidden md:col-span-3 flex items-center justify-between gap-[1rem] bg-gradient-to-br from-brand/25 via-card to-card p-[1.5rem] md:p-[2.5rem] transition-colors duration-300 hover:border-brand"
        >
          <span className="min-w-0">
            <span className="flex items-center gap-[0.5rem] text-muted">
              <Mail size={18} className="text-brand2" aria-hidden />
              Email me
            </span>
            <span className="mt-[0.5rem] block font-display font-semibold text-[clamp(0.85rem,4.1vw,1.1rem)] sm:text-[1.6rem] lg:text-[2rem] [overflow-wrap:anywhere]">
              {profile.email}
            </span>
          </span>
          <ArrowUpRight
            size={28}
            className={`hidden sm:block ${arrow}`}
            aria-hidden
          />
        </a>

        {socials.map((s, i) => {
          const Icon = icons[s.icon] || ArrowUpRight;
          return (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--i": i + 1 }}
              className="rise card group flex items-center gap-[1rem] p-[1.25rem] transition-colors duration-300 hover:border-brand"
            >
              <span className="grid shrink-0 place-items-center w-[2.75rem] h-[2.75rem] rounded-full bg-brand/15 text-brand2">
                <Icon size={20} aria-hidden />
              </span>
              <span className="flex-1 font-medium">{s.label}</span>
              <ArrowUpRight size={20} className={arrow} aria-hidden />
            </a>
          );
        })}
      </div>
    </Section>
  );
}
