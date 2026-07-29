import Link from "next/link";

import ProjectImage from "@/components/ProjectImage";
import type { WebProject } from "@/data/webProjects";

type WebProjectCardProps = {
  project: WebProject;
};

const previewFrameClass =
  "relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#ff4fd8]/12 via-[#0f0f14] to-black/30 sm:h-48";

export default function WebProjectCard({ project }: WebProjectCardProps) {
  return (
    <Link
      href={`/work/web/${project.slug}`}
      className="premium-card group rounded-2xl border border-white/10 bg-gradient-to-br from-[#ff4fd8]/10 via-white/[0.02] to-[#0f0f14] p-6 transition hover:border-[#ff4fd8]/45"
    >
      <div className={previewFrameClass}>
        <ProjectImage
          src={project.coverImage}
          alt={`${project.name} portfolio website preview`}
          label={project.name}
          className="!rounded-2xl object-cover object-bottom"
        />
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
