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
        <h2 className="v4-h2 text-[22px] md:text-[26px] text-[#191919] mb-6">
          {heading}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {images.map((img, i) => (
          <figure key={i}>
            <div className="bg-[#EFEDE7] p-4 md:p-5 rounded-[12px] shadow-[inset_0_0_0_1px_rgba(25,25,25,0.047)]">
              <ClickableImage
                src={img.src}
                alt={img.alt}
                className="block w-full h-auto rounded-[4px] shadow-[0_6px_18px_rgba(25,25,25,0.082)]"
                loading="lazy"
              />
            </div>
            {img.caption && (
              <figcaption className="v4-figcaption mt-3 leading-relaxed">
                {img.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
