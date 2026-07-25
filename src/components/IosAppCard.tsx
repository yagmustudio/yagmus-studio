import Link from "next/link";

import ProjectImage from "@/components/ProjectImage";
import type { IosProject } from "@/data/iosProjects";

type IosAppCardProps = {
  project: IosProject;
};

const previewFrameClass =
  "flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#ff4fd8]/12 via-[#0f0f14] to-black/30 p-6 sm:h-48";

export default function IosAppCard({ project }: IosAppCardProps) {
  return (
    <Link
      href={`/work/apps/${project.slug}`}
      className="premium-card group rounded-2xl border border-white/10 bg-gradient-to-br from-[#ff4fd8]/10 via-white/[0.02] to-[#0f0f14] p-6 transition hover:border-[#ff4fd8]/45"
    >
      <div className={previewFrameClass}>
        <div className="relative aspect-square h-full max-h-36 w-auto max-w-[9rem] sm:max-h-40 sm:max-w-[10rem]">
          <ProjectImage
            src={project.logoImage}
            alt={`${project.name} app logo`}
            label={project.name}
            className="!rounded-xl object-contain"
          />
        </div>
      </div>
      <h3 className="mt-5 text-lg font-semibold text-[#f8f8ff] sm:text-xl">{project.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#f8f8ff]/75 sm:text-[0.95rem]">
        {project.tagline}
      </p>
      <p className="mt-5 text-sm font-medium text-[#ffc1f0] group-hover:text-[#ff4fd8]">
        View Project →
      </p>
    </Link>
  );
}

export function IosAppComingSoonCard({ label }: { label: string }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#ff4fd8]/10 via-white/[0.02] to-[#0f0f14] p-6">
      <div className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] sm:h-48">
        <p className="text-sm font-medium text-[#f8f8ff]/55">Preview coming soon</p>
      </div>
      <p className="mt-5 text-base font-medium text-[#f8f8ff]/70">{label}</p>
      <p className="mt-2 text-sm text-[#f8f8ff]/50">Currently in development.</p>
    </article>
  );
}
