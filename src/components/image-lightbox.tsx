"use client";

import { useRef, useCallback } from "react";
import { X, Maximize2 } from "lucide-react";
import { asset } from "@/lib/utils";

export function ClickableImage({
  src,
  alt,
  className,
  loading,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const href = asset(src);

  const openModal = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeModal = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="group/lightbox relative block w-full cursor-zoom-in text-left rounded-[6px] focus-visible:outline-[3px] focus-visible:outline-[#191919] focus-visible:outline-offset-[5px]"
        aria-label={`View larger image: ${alt}`}
      >
        <img
          src={href}
          alt={alt}
          className={className}
          loading={loading}
        />
        <span
          className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#191919]/85 px-3 py-1.5 font-sans text-xs font-medium text-white opacity-100 md:opacity-0 transition-opacity duration-200 md:group-hover/lightbox:opacity-100 md:group-focus-visible/lightbox:opacity-100"
          aria-hidden="true"
        >
          <Maximize2 size={12} strokeWidth={2} />
          Enlarge
        </span>
      </button>
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none bg-[#191919]/95 p-4 md:p-12 backdrop:bg-transparent open:flex open:items-center open:justify-center"
        aria-label={alt}
      >
        <button
          type="button"
          onClick={closeModal}
          className="fixed top-4 right-4 md:top-6 md:right-6 z-[210] inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Close enlarged image"
        >
          <X size={24} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <img
          src={href}
          alt={alt}
          className="max-w-full max-h-full object-contain rounded-[4px]"
        />
      </dialog>
    </>
  );
}
