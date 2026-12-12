export function NumberedListSection({
  heading,
  items,
}: {
  heading: string;
  items: { label: string; body?: string; subitems?: { label: string; body: string }[] }[];
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16">
      <div className="md:col-span-4">
        <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-foreground">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8 divide-y divide-border">
        {items.map((item, i) => (
          <div key={i} className="py-6 first:pt-0 last:pb-0">
            <div className="flex items-baseline gap-4 mb-2.5">
              <span className="font-mono text-xs font-medium text-accent tabular-nums shrink-0" aria-hidden="true">
                {(i + 1).toString().padStart(2, "0")}
              </span>
              <h3 className="font-serif text-xl md:text-2xl font-normal leading-snug text-foreground">
                {item.label}
              </h3>
            </div>
            {item.body && (
              <p className="text-base leading-[1.75] text-foreground/80 pl-8 mb-3 max-w-[65ch]">
                {item.body}
              </p>
            )}
            {item.subitems && item.subitems.length > 0 && (
              <ul className="pl-8 space-y-2.5">
                {item.subitems.map((sub, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent/60 rounded-full mt-2.5 shrink-0" aria-hidden="true" />
                    <p className="text-base leading-[1.7] text-foreground/80 max-w-[62ch]">
                      <span className="text-foreground font-medium">{sub.label}</span>
                      {": "}
                      {sub.body}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
