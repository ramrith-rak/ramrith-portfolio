import { ClickableImage } from "@/components/image-lightbox";

export function ImageGridSection({
  heading,
  images,
}: {
  heading?: string;
  images: { src: string; alt: string; caption?: string }[];
}) {
  return (
    <section>
      {heading && (
        <h2 className="font-serif text-2xl md:text-3xl font-normal tracking-tight text-foreground mb-8">
          {heading}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {images.map((img, i) => (
          <figure key={i}>
            <div className="aspect-[16/10] bg-[#F5F3F0] rounded-sm border border-border overflow-hidden relative shadow-sm hover:shadow-[0_12px_36px_-8px_rgba(72,89,133,0.16)] hover:-translate-y-0.5 transition-all duration-500">
              <ClickableImage
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 w-full h-full p-5 md:p-7 object-contain transition-all duration-500"
                loading="lazy"
              />
            </div>
            {img.caption && (
              <figcaption className="text-sm text-muted mt-3 leading-relaxed">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
