export function LearningsSection({ heading, items }: { heading?: string; items: string[] }) {
  return (
    <section className="max-w-3xl mx-auto">
      {heading && (
        <h2 className="v4-h2 text-[22px] md:text-[26px] text-[#191919] mb-8 text-center">
          {heading}
        </h2>
      )}
      <ol className="space-y-6">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-5">
            <span className="font-sans text-2xl md:text-3xl font-semibold text-[#52524E]/60 leading-none shrink-0 tabular-nums mt-0.5" aria-hidden="true">
              {(i + 1).toString().padStart(2, "0")}
            </span>
            <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65]">
              {item}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
