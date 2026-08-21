"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ZoomableImageProps {
  src: string;
  alt: string;
}

export default function ZoomableImage({ src, alt }: ZoomableImageProps) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function handleClose() {
    setOpen(false);
    setZoomed(false);
    triggerRef.current?.focus();
  }

  function handleImageClick(e: React.MouseEvent<HTMLImageElement>) {
    e.stopPropagation();

    if (!zoomed) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickXRatio = (e.clientX - rect.left) / rect.width;
      const clickYRatio = (e.clientY - rect.top) / rect.height;
      setZoomed(true);

      requestAnimationFrame(() => {
        const container = dialogRef.current;
        const img = imgRef.current;
        if (!container || !img) return;
        container.scrollTo({
          left: clickXRatio * img.offsetWidth - container.clientWidth / 2,
          top: clickYRatio * img.offsetHeight - container.clientHeight / 2,
        });
      });
    } else {
      setZoomed(false);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="group relative aspect-square w-full cursor-zoom-in overflow-hidden bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
        aria-label={`View larger image: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          priority
        />
      </button>

      {open && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={handleClose}
          className={`fixed inset-0 z-50 bg-black/90 ${
            zoomed
              ? "overflow-auto"
              : "flex items-center justify-center p-4 sm:p-8"
          }`}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={handleClose}
            className="fixed right-4 top-4 z-10 bg-black/60 px-3 py-2 text-sm uppercase tracking-widest text-white/90 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            ✕ Close
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            onClick={handleImageClick}
            className={
              zoomed
                ? "w-[200%] max-w-none cursor-zoom-out sm:w-[160%]"
                : "mx-auto max-h-[85vh] max-w-[90vw] cursor-zoom-in object-contain"
            }
          />
        </div>
      )}
    </>
  );
}
