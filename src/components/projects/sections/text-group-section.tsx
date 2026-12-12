export function TextGroupSection({ heading, paragraphs }: { heading: string; paragraphs: string[] }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16">
      <div className="md:col-span-4">
        <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-foreground">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8 space-y-5">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-base md:text-[17px] leading-[1.75] text-foreground/85 max-w-[65ch]">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
