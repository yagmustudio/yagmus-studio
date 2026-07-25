"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";

type ScreenshotLightboxProps = {
  images: string[];
  currentIndex: number;
  projectName: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function ScreenshotLightbox({
  images,
  currentIndex,
  projectName,
  onClose,
  onNavigate,
}: ScreenshotLightboxProps) {
  const total = images.length;
  const src = images[currentIndex];

  const goPrev = useCallback(() => {
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, onNavigate, total]);

  const goNext = useCallback(() => {
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, onNavigate, total]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
      if (event.key === "ArrowLeft" && total > 1) {
        goPrev();
      }
      if (event.key === "ArrowRight" && total > 1) {
        goNext();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goNext, goPrev, onClose, total]);

  if (!src) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectName} screenshot viewer`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        aria-label="Close screenshot viewer"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col items-center">
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-2 right-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0f0f14]/90 text-xl text-[#f8f8ff] transition hover:border-[#ff4fd8]/55 hover:text-[#ffc1f0] sm:-top-3 sm:right-2"
          aria-label="Close"
        >
          ×
        </button>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                goPrev();
              }}
              className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-[#0f0f14]/85 px-3 py-2 text-sm text-[#f8f8ff] transition hover:border-[#ff4fd8]/55 sm:-left-4"
              aria-label="Previous screenshot"
            >
              ←
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                goNext();
              }}
              className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-[#0f0f14]/85 px-3 py-2 text-sm text-[#f8f8ff] transition hover:border-[#ff4fd8]/55 sm:-right-4"
              aria-label="Next screenshot"
            >
              →
            </button>
          </>
        ) : null}

        <div
          className="relative max-h-[78vh] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0f0f14]/95 p-2 shadow-[0_0_40px_rgba(255,79,216,0.15)]"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="relative flex max-h-[74vh] min-h-[40vh] w-full items-center justify-center">
            <Image
              src={src}
              alt={`${projectName} screenshot ${currentIndex + 1}`}
              width={1200}
              height={1600}
              className="max-h-[74vh] w-auto max-w-full object-contain"
              priority
            />
          </div>
        </div>

        <p className="relative z-10 mt-4 text-sm font-medium text-[#ffc1f0]">
          {currentIndex + 1} / {total}
        </p>
      </div>
    </div>
  );
}
