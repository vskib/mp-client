import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="safe-x border-t-[1px] border-line pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[1.5rem]">
      <div className="mx-auto flex w-[100%] max-w-[72rem] items-center justify-between gap-[1rem] text-[0.92rem] text-muted">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <a href="#home" className="btn btn-ghost shrink-0">
          <ArrowUp size={16} aria-hidden />
          Top
        </a>
      </div>
    </footer>
  );
}
