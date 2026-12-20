import useReveal from "../hooks/useReveal";
export default function Section({ id, tag, title, subtitle, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="px-[5vw] py-[5rem]">
      <div ref={ref} className="w-[100%] mx-auto max-w-[75rem]">
        {title && (
          <header className="rise mb-[2.5rem] w-[100%] md:w-[60%]">
            {tag && <p className="tag mb-[1rem]">{tag}</p>}
            <h2 className="font-display text-[2.25rem] md:text-[3.5rem] font-semibold leading-[1.15] tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-[0.75rem] text-[1rem] text-muted leading-relaxed text-justify">
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
