import Link from "next/link";

import ProjectImage from "@/components/ProjectImage";
import type { SocialProject } from "@/data/socialProjects";

type SocialProjectCardProps = {
  project: SocialProject;
};

const listingIcons: Record<string, { src: string; alt: string }> = {
  "nova-dokum": { src: "/images/logo/4.png", alt: "Nova Döküm logo" },
  "oba-paslanmaz": { src: "/images/logo/5.png", alt: "Oba Paslanmaz logo" },
  "karayaka-otomotiv": { src: "/images/logo/6.png", alt: "Karayaka Otomotiv logo" },
  "ram-teknoloji": { src: "/images/logo/2.png", alt: "RAM Teknoloji logo" },
  "otoparca-city": { src: "/images/logo/3.png", alt: "Oto Parça City logo" },
  "other-projects": { src: "/images/logo/1.png", alt: "Yagmus Studio logo" },
};

export default function SocialProjectCard({ project }: SocialProjectCardProps) {
  const icon = listingIcons[project.slug];

  return (
    <Link
      href={`/work/social/${project.slug}`}
      className="premium-card group rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.05] via-[#4f2d5c]/[0.05] to-white/[0.02] p-4 hover:border-[#6a4080]/50"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-3xl border border-[#c0c0c0]/25 bg-[#0f0f14]/45 p-1 shadow-[inset_0_0_14px_rgba(255,255,255,0.06)]">
        <div className="flex h-full w-full items-center justify-center rounded-[1.35rem] bg-gradient-to-br from-[#5c3470]/20 via-white/[0.04] to-[#0f0f14] p-6 transition duration-300 ease-in-out group-hover:scale-[1.03]">
          {icon ? (
            <div className="relative h-full max-h-full w-full max-w-[75%]">
              <ProjectImage
                src={icon.src}
                alt={icon.alt}
                label={project.company}
                className="!rounded-none object-contain object-center"
              />
            </div>
          ) : (
            <span className="text-sm font-medium text-[#f8f8ff]">{project.company}</span>
          )}
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-semibold leading-tight text-[#f8f8ff] sm:text-xl">
          {project.company}
        </h3>
        <p className="mt-1 text-sm text-[#f8f8ff]/68 sm:text-[0.95rem]">{project.handle}</p>
        <p className="mt-4 text-sm font-medium text-[#b8a0c4]">View Project →</p>
      </div>
    </Link>
  );
}
