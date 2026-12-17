import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile, socials } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import ContactForm from "./ContactForm";

const icons = { github: Github, linkedin: Linkedin, facebook: Facebook };

const row =
  "group flex items-center gap-[1rem] rounded-[1.25rem] border-[1px] border-white/10 bg-bg/60 backdrop-blur-md transition duration-300 hover:border-brand/70 hover:bg-brand/10";
const badge =
  "grid shrink-0 place-items-center w-[2.75rem] h-[2.75rem] rounded-[0.9rem] bg-brand/15 text-brand2 transition duration-300 group-hover:bg-brand group-hover:text-bg";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard blocked: the mailto link beside this button still works.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="mr-[0.75rem] grid shrink-0 place-items-center w-[2.5rem] h-[2.5rem] rounded-full border-[1px] border-white/10 text-muted transition hover:border-brand hover:text-white"
    >
      {copied ? (
        <Check size={17} className="text-brand2" aria-hidden />
      ) : (
        <Copy size={17} aria-hidden />
      )}
    </button>
  );
}

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} className="px-[5vw] py-[5rem]">
      <div className="rise mx-auto w-[100%] max-w-[75rem]">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.75rem] border-[1px] border-white/10 bg-gradient-to-br from-[#2A1304] via-card to-bg2 p-[1.5rem] sm:p-[2.5rem] lg:p-[4rem]">
          <div
            aria-hidden
            className="breathe pointer-events-none absolute -left-[15%] -top-[35%] w-[60%] aspect-square rounded-full bg-brand/30 blur-[6rem]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-[20%] -bottom-[40%] w-[55%] aspect-square rounded-full bg-brand2/15 blur-[6rem]"
          />

          <div className="relative grid items-center gap-[2.5rem] lg:grid-cols-2 lg:gap-[4rem]">
            <div>
              <p className="tag">Contact</p>
              <h2 className="mt-[1.25rem] font-display text-[2.5rem] md:text-[4rem] font-semibold leading-[1.08] tracking-tight">
                Let's work{" "}
                <span className="bg-gradient-to-r from-brand via-brand2 to-[#FFC299] bg-clip-text text-transparent">
                  together
                </span>
              </h2>
              <p className="mt-[1.25rem] max-w-[28rem] text-[1.05rem] leading-relaxed text-muted">
                Open to internships, collaborations, and learning
                opportunities. Email me or reach out on any of these.
              </p>
              {profile.location && (
                <p className="mt-[1.75rem] text-[0.9rem] text-muted">
                  Based in the {profile.location}
                </p>
              )}
            </div>

            <ul className="min-w-0 space-y-[0.75rem]">
              <li className={row}>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 flex-1 items-center gap-[1rem] rounded-[1.25rem] py-[0.9rem] pl-[0.9rem]"
                >
                  <span className={badge}>
                    <Mail size={20} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.75rem] text-muted">
                      Email
                    </span>
                    <span className="block font-medium text-[0.85rem] sm:text-[1rem] [overflow-wrap:anywhere]">
                      {profile.email}
                    </span>
                  </span>
                </a>
                <CopyButton text={profile.email} />
              </li>
              {socials.map((s) => {
                const Icon = icons[s.icon] || ArrowUpRight;
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${row} p-[0.9rem]`}
                    >
                      <span className={badge}>
                        <Icon size={20} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{s.label}</span>
                        <span className="block truncate text-[0.8rem] text-muted">
                          {s.href.replace(/^https?:\/\//, "")}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        aria-hidden
                        className="mr-[0.5rem] shrink-0 text-muted transition duration-300 group-hover:text-brand2 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
