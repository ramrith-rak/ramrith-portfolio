export function LearningsSection({ heading, items }: { heading?: string; items: string[] }) {
  return (
    <section className="max-w-3xl mx-auto">
      {heading && (
        <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-foreground mb-10 text-center">
          {heading}
        </h2>
      )}
      <ol className="space-y-6">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-6">
            <span className="font-serif text-4xl md:text-5xl font-light text-accent/45 leading-none shrink-0 tabular-nums" aria-hidden="true">
              {(i + 1).toString().padStart(2, "0")}
            </span>
            <p className="text-base md:text-[17px] leading-[1.75] text-foreground/85 pt-1">
              {item}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
