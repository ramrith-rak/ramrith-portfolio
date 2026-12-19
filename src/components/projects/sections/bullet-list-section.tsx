export function BulletListSection({ heading, items }: { heading: string; items: string[] }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-14">
      <div className="md:col-span-4">
        <h2 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8">
        <ul className="space-y-4">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3.5 text-[16px] md:text-[18px] leading-[1.65] text-[#464642] max-w-[65ch]">
              <span className="w-1.5 h-1.5 bg-[#191919] rounded-full mt-2.5 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
