export function NumberedListSection({
  heading,
  items,
}: {
  heading: string;
  items: { label: string; body?: string; subitems?: { label: string; body: string }[] }[];
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-14">
      <div className="md:col-span-4">
        <h2 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8 divide-y divide-[#CFCDC6]">
        {items.map((item, i) => (
          <div key={i} className="py-6 first:pt-0 last:pb-0">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="font-sans text-sm font-semibold text-[#52524E] tabular-nums shrink-0" aria-hidden="true">
                {(i + 1).toString().padStart(2, "0")}
              </span>
              <h3 className="font-sans text-[19px] md:text-[22px] font-semibold tracking-[-0.02em] leading-snug text-[#191919]">
                {item.label}
              </h3>
            </div>
            {item.body && (
              <p className="v4-copy text-[16px] md:text-[17px] leading-[1.65] pl-8 mb-3 max-w-[65ch]">
                {item.body}
              </p>
            )}
            {item.subitems && item.subitems.length > 0 && (
              <ul className="pl-8 space-y-2.5">
                {item.subitems.map((sub, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-[#52524E] rounded-full mt-2.5 shrink-0" aria-hidden="true" />
                    <p className="v4-copy text-[16px] leading-[1.65] max-w-[62ch]">
                      <span className="text-[#191919] font-semibold">{sub.label}</span>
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
