"use client";

import { useState } from "react";

import ProjectImage from "@/components/ProjectImage";
import ScreenshotLightbox from "@/components/ScreenshotLightbox";

type IosAppScreenshotsProps = {
  projectName: string;
  images: string[];
  imageAlts?: string[];
};

export default function IosAppScreenshots({
  projectName,
  images,
  imageAlts,
}: IosAppScreenshotsProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:max-w-3xl sm:grid-cols-2">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="premium-card group overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.02] p-2 text-left transition hover:border-[#ff4fd8]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4fd8]/60"
          >
            <div className="aspect-[3/4]">
              <ProjectImage
                src={image}
                alt={imageAlts?.[index] ?? `${projectName} screenshot ${index + 1}`}
                label={`${projectName} • ${String(index + 1).padStart(2, "0")}`}
                className="transition duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </button>
        ))}
      </div>

      {lightboxIndex !== null ? (
        <ScreenshotLightbox
          images={images}
          currentIndex={lightboxIndex}
          projectName={projectName}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      ) : null}
    </>
  );
}
