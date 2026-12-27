import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";

const ids = navLinks.map((l) => l.href.slice(1));

// The theme lives on <html>, set before the first paint by index.html.
function setTheme(light) {
  const root = document.documentElement;
  if (light) root.dataset.theme = "light";
  else delete root.dataset.theme;
  document.querySelector('[name="theme-color"]').content = light
    ? "#f6f5f2"
    : "#0a0a0a";
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {
    // Storage blocked: the choice lasts until the page is closed.
  }
}

function ThemeButton() {
  const change = (e) => {
    const root = document.documentElement;
    const light = root.dataset.theme !== "light";
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return setTheme(light);
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(() => setTheme(light))
      .ready.then(() =>
        root.animate(
          {
            clipPath: [
              `circle(0 at ${x}px ${y}px)`,
              `circle(${r}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 600,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {}); // skipped, for example in a background tab
  };
  return (
    <button
      type="button"
      onClick={change}
      aria-label="Switch between dark and light"
      className="grid h-[2.75rem] w-[2.75rem] shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-fg"
    >
      <Moon size={18} className="[[data-theme=light]_&]:hidden" />
      <Sun size={18} className="hidden [[data-theme=light]_&]:block" />
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  // The highlight that slides to the active link.
  const linksRef = useRef(null);
  const [pill, setPill] = useState(null);
  useEffect(() => {
    const box = linksRef.current;
    const measure = () => {
      const el = box.querySelector(`[href="#${active}"]`);
      if (el?.offsetWidth) setPill({ x: el.offsetLeft, w: el.offsetWidth });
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
      aria-current={active === l.href.slice(1) ? "true" : undefined}
      className="relative flex min-h-[2.75rem] items-center px-[0.95rem] text-[0.9rem] text-muted transition-colors hover:text-fg aria-[current]:text-fg"
    >
      {l.label}
    </a>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 pl-[max(4vw,env(safe-area-inset-left))] pr-[max(4vw,env(safe-area-inset-right))] pt-[max(0.85rem,env(safe-area-inset-top))]">
      <div
        aria-hidden
        className="scroll-progress absolute inset-x-0 top-0 h-[2px] bg-brand"
      />
      <nav
        aria-label="Main"
        className="mx-auto flex w-[100%] items-center justify-between rounded-full border-[1px] border-line bg-card/80 p-[0.3rem] shadow-[0_1rem_2.5rem_-1.25rem_rgb(0_0_0/0.6)] backdrop-blur-md md:w-fit md:gap-[0.5rem]"
      >
        <a
          href="#home"
          className="flex min-h-[2.75rem] items-center px-[1rem] font-display text-[1.45rem] italic leading-none"
        >
          {profile.brand}
        </a>

        <div ref={linksRef} className="relative hidden md:flex">
          {pill && (
            <span
              aria-hidden
              className="absolute inset-y-[0.25rem] left-0 rounded-full bg-fg/10 transition-all duration-500 ease-out"
              style={{ transform: `translateX(${pill.x}px)`, width: pill.w }}
            />
          )}
          {navLinks.slice(0, -1).map(link)}
        </div>

        <div className="flex items-center">
          <ThemeButton />
          <a href="#contact" className="btn btn-primary ml-[0.25rem] hidden md:inline-flex">
            Say hi
          </a>
          <button
            className="grid h-[2.75rem] w-[2.75rem] place-items-center md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`mt-[0.5rem] overflow-hidden rounded-[1.5rem] border-[1px] border-line bg-card/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open
            ? "visible max-h-[28rem] opacity-100"
            : "invisible max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col p-[0.75rem]">{navLinks.map(link)}</div>
      </div>
    </header>
  );
}
