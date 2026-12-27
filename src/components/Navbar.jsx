import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";

const ids = navLinks.map((l) => l.href.slice(1));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  // Underline that slides to the active link.
  const linksRef = useRef(null);
  const [bar, setBar] = useState(null);
  useEffect(() => {
    const box = linksRef.current;
    const measure = () => {
      const el = box.querySelector(`[href="#${active}"]`);
      if (el?.offsetWidth) setBar({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure); // breakpoints and late web fonts
    ro.observe(box);
    return () => ro.disconnect();
  }, [active]);

  const link = (l) => (
    <a
      key={l.href}
      href={l.href}
      onClick={() => setOpen(false)}
      className={`text-[0.95rem] transition-colors ${
        active === l.href.slice(1)
          ? "text-brand2"
          : "text-muted hover:text-white"
      }`}
    >
      {l.label}
    </a>
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 pl-[max(3vw,env(safe-area-inset-left))] pr-[max(3vw,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))]">
      <div
        aria-hidden
        className="scroll-progress absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-brand to-brand2"
      />
      <nav
        aria-label="Main"
        className="mx-auto max-w-[75rem] w-[100%] rounded-full border-[1px] border-line bg-bg/80 backdrop-blur-md px-[1.25rem] py-[0.6rem] flex items-center justify-between"
      >
        <a
          href="#home"
          className="flex min-h-[2.5rem] items-center pl-[0.25rem] font-display font-semibold text-[1.1rem]"
        >
          {profile.brand}
        </a>

        {/* Desktop Navigation */}
        <div
          ref={linksRef}
          className="relative hidden md:flex items-center gap-[1.25rem] lg:gap-[2rem]"
        >
          {navLinks.slice(1).map(link)}
          {bar && (
            <span
              aria-hidden
              className="absolute left-0 -bottom-[0.35rem] h-[2px] w-[1px] origin-left bg-brand transition-transform duration-500 ease-out"
              style={{ transform: `translateX(${bar.x}px) scaleX(${bar.w})` }}
            />
          )}
        </div>

        <a
          href="#contact"
          className="btn btn-primary hidden md:inline-flex !py-[0.55rem]"
        >
          Let's Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-[0.5rem]"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-menu"
        className={`md:hidden mx-auto mt-[0.5rem] w-[100%] max-w-[75rem] overflow-hidden rounded-[1.5rem] border-[1px] border-line bg-bg2/95 backdrop-blur-md transition-all duration-300 ${
          open
            ? "visible max-h-[28rem] opacity-100"
            : "invisible max-h-0 opacity-0 border-transparent"
        }`}
      >
        <div className="flex flex-col gap-[1.25rem] p-[1.5rem]">
          {navLinks.map(link)}

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn btn-primary"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </header>
  );
}
