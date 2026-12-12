import { ClickableImage } from "@/components/image-lightbox";

export function ImageSection({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      <div className="aspect-[16/9] bg-[#F5F3F0] rounded-sm border border-border overflow-hidden relative shadow-sm hover:shadow-[0_12px_36px_-8px_rgba(72,89,133,0.16)] hover:-translate-y-0.5 transition-all duration-500">
        <ClickableImage
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full p-5 md:p-8 object-contain transition-all duration-500"
          loading="lazy"
        />
      </div>
      {caption && (
        <figcaption className="text-sm text-muted mt-3.5 text-center max-w-2xl mx-auto leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
