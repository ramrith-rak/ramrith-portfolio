export function PullQuoteSection({ text, attribution }: { text: string; attribution?: string }) {
  return (
    <section className="max-w-3xl mx-auto py-10 md:py-14 border-y border-[#CFCDC6]">
      <blockquote className="font-sans text-[22px] md:text-[30px] font-medium tracking-[-0.025em] leading-[1.3] text-[#191919] text-center text-balance">
        &ldquo;{text}&rdquo;
      </blockquote>
      {attribution && (
        <p className="font-sans text-sm font-medium text-[#52524E] text-center mt-4">
          {attribution}
        </p>
      )}
    </section>
  );
}
