export function BulletListSection({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16">
      <div className="md:col-span-4">
        <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-foreground">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8">
        <ul className="space-y-4">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3.5 text-base md:text-[17px] leading-[1.7] text-foreground/85 max-w-[65ch]">
              <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
