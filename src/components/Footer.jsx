import { useEffect, useState } from "react";
import { navLinks, profile, socials } from "../data/portfolio";
import SocialIcon from "./SocialIcon";

export default function Footer() {
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="border-t-[1px] border-line safe-x pt-[3rem] pb-[max(3rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-[75rem] w-[100%] grid gap-[2rem] lg:grid-cols-[1fr_auto_1fr] items-center">
        {/* Profile Photo and Tagline */}
        <div>
          <a
            href="#home"
            className="inline-flex font-display font-semibold text-[1.1rem]"
          >
            {profile.brand}
          </a>

          <p className="mt-[0.75rem] text-[0.95rem] text-muted">
            {profile.tagline}
          </p>
        </div>

        {/* Footer Navigation */}
        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-[1.5rem] gap-y-[0.5rem] lg:justify-center"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.9rem] text-muted hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex gap-[0.75rem] lg:justify-end">
          {socials.map((s) => (
            <SocialIcon key={s.label} {...s} />
          ))}
        </div>
      </div>

      {/* Copyright */}
      <p className="mx-auto mt-[2rem] max-w-[75rem] border-t-[1px] border-line pt-[1.5rem] text-[0.85rem] text-muted">
        © {year} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
