"use client";

import { useRef, useCallback } from "react";
import { Maximize2, X } from "lucide-react";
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
        className="group/lightbox relative block w-full h-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2"
        aria-label={`View larger image: ${alt}`}
      >
        <img
          src={href}
          alt={alt}
          className={className}
          loading={loading}
        />
        <span
          className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-foreground/85 px-2.5 py-1.5 font-mono text-[11px] font-medium text-background opacity-0 transition-opacity duration-200 group-hover/lightbox:opacity-100 group-focus-visible/lightbox:opacity-100"
          aria-hidden="true"
        >
          <Maximize2 size={12} strokeWidth={1.75} />
          Enlarge
        </span>
      </button>
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none bg-foreground/95 p-8 md:p-16 backdrop:bg-transparent open:flex open:items-center open:justify-center"
        aria-label={alt}
      >
        <button
          type="button"
          onClick={closeModal}
          className="fixed top-6 right-6 z-[210] inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm p-2 text-background/85 hover:text-background transition-colors cursor-pointer"
          aria-label="Close enlarged image"
        >
          <X size={28} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <img
          src={href}
          alt={alt}
          className="max-w-full max-h-full object-contain rounded-sm"
        />
      </dialog>
    </>
  );
}
