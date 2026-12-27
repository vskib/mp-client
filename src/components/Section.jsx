import useReveal from "../hooks/useReveal";

export default function Section({ id, title, subtitle, aside, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="safe-x py-[5rem] lg:py-[7rem]">
      <div ref={ref} className="mx-auto w-[100%] max-w-[72rem]">
        {title && (
          <header className="rise mb-[2.5rem] flex flex-wrap items-end justify-between gap-[1.5rem]">
            <div className="max-w-[40rem]">
              <Title>{title}</Title>
              {subtitle && (
                <p className="mt-[1rem] max-w-[34rem] leading-relaxed text-muted">
                  {subtitle}
                </p>
              )}
            </div>
            {aside}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export const Title = ({ children }) => (
  <h2 className="type-head text-[2.25rem] leading-[1.05] tracking-[-0.02em] md:text-[3.5rem]">
    {children}
  </h2>
);
