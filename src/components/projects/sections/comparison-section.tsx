import { ClickableImage } from "@/components/image-lightbox";

export function ComparisonSection({
  heading,
  before,
  after,
  body,
}: {
  heading: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  body?: string;
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-14">
      <div className="md:col-span-4">
        <h2 className="v4-h2 text-[22px] md:text-[26px] text-[#191919]">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8 space-y-6">
        <div className="bg-[#EFEDE7] p-4 md:p-6 rounded-[12px] shadow-[inset_0_0_0_1px_rgba(25,25,25,0.047)] grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
          <figure>
            <ClickableImage
              src={before.src}
              alt={before.alt}
              className="block w-full h-auto rounded-[4px] shadow-[0_6px_18px_rgba(25,25,25,0.082)]"
              loading="lazy"
            />
            <figcaption className="v4-figcaption text-center mt-3">
              Before
            </figcaption>
          </figure>
          <figure>
            <ClickableImage
              src={after.src}
              alt={after.alt}
              className="block w-full h-auto rounded-[4px] shadow-[0_6px_18px_rgba(25,25,25,0.082)]"
              loading="lazy"
            />
            <figcaption className="v4-figcaption text-center mt-3 text-[#191919]">
              After
            </figcaption>
          </figure>
        </div>
        {body && (
          <p className="v4-copy text-[16px] md:text-[18px] leading-[1.65] max-w-[65ch]">
            {body}
          </p>
        )}
      </div>
    </section>
  );
}
