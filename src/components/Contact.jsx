import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react";
import { profile, socials } from "../data/portfolio";
import useReveal from "../hooks/useReveal";
import { Title } from "./Section";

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
    <button type="button" onClick={copy} className="btn btn-primary">
      {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
      <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
    </button>
  );
}

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} className="safe-x py-[5rem] lg:py-[7rem]">
      <div className="rise mx-auto w-[100%] max-w-[72rem]">
        <Title>
          Start a <em>conversation</em>
        </Title>
        <p className="mt-[1rem] max-w-[34rem] leading-relaxed text-muted">
          Open to internships, collaborations, and learning opportunities. Email
          me or reach out on any of these.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-[2.5rem] block w-fit font-display text-[clamp(2.1rem,7.6vw,6.5rem)] italic leading-[1.1] tracking-[-0.03em] transition-colors hover:text-brand2"
        >
          {profile.email}
        </a>
        <div className="mt-[2rem] flex flex-wrap gap-[0.75rem]">
          <CopyButton text={profile.email} />
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              {s.label}
              <ArrowUpRight size={15} aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
