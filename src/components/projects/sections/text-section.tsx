export function TextSection({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-14">
      <div className="md:col-span-4">
        <h2 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8">
        <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
          {body}
        </p>
      </div>
    </section>
  );
}
