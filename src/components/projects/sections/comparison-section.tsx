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
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-16">
      <div className="md:col-span-4">
        <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-foreground">
          {heading}
        </h2>
      </div>
      <div className="md:col-span-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure>
            <figcaption className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted mb-3">
              Before
            </figcaption>
            <div className="aspect-[4/3] bg-[#F5F3F0] rounded-sm border border-border overflow-hidden relative shadow-sm hover:shadow-[0_12px_36px_-8px_rgba(72,89,133,0.16)] hover:-translate-y-0.5 transition-all duration-500">
              <ClickableImage
                src={before.src}
                alt={before.alt}
                className="absolute inset-0 w-full h-full p-4 md:p-6 object-contain transition-all duration-500"
                loading="lazy"
              />
            </div>
          </figure>
          <figure>
            <figcaption className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent mb-3">
              After
            </figcaption>
            <div className="aspect-[4/3] bg-[#F5F3F0] rounded-sm border border-accent/40 overflow-hidden relative shadow-sm hover:shadow-[0_12px_36px_-8px_rgba(72,89,133,0.2)] hover:-translate-y-0.5 transition-all duration-500">
              <ClickableImage
                src={after.src}
                alt={after.alt}
                className="absolute inset-0 w-full h-full p-4 md:p-6 object-contain transition-all duration-500"
                loading="lazy"
              />
            </div>
          </figure>
        </div>
        {body && (
          <p className="text-base leading-[1.75] text-foreground/80 max-w-[65ch]">
            {body}
          </p>
        )}
      </div>
    </section>
  );
}
