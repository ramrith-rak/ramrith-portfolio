import { ClickableImage } from "@/components/image-lightbox";

export function ImageSection({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      <div className="bg-[#EFEDE7] p-4 md:p-6 rounded-[12px] shadow-[inset_0_0_0_1px_rgba(25,25,25,0.047)]">
        <ClickableImage
          src={src}
          alt={alt}
          className="block w-full h-auto rounded-[4px] shadow-[0_6px_18px_rgba(25,25,25,0.082)]"
          loading="lazy"
        />
      </div>
      {caption && (
        <figcaption className="v4-figcaption mt-3 text-center max-w-[62ch] mx-auto leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
