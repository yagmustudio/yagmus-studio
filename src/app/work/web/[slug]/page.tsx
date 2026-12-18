import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import IosAppScreenshots from "@/components/IosAppScreenshots";
import { webProjects, webProjectsBySlug } from "@/data/webProjects";

type WebProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return webProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WebProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = webProjectsBySlug.get(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.metaDescription,
  };
}

const linkClassName =
  "mt-4 inline-block break-all text-sm text-[#ffc1f0] underline decoration-[#ff4fd8]/40 underline-offset-4 transition hover:text-[#ff4fd8] hover:decoration-[#ff4fd8] sm:text-[0.95rem]";

export default async function WebProjectPage({ params }: WebProjectPageProps) {
  const { slug } = await params;
  const project = webProjectsBySlug.get(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href="/work/web"
        className="inline-flex rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-[#f8f8ff] transition hover:border-[#ff4fd8]/50"
      >
        ← Back to Web Projects
      </Link>

      <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <p className="text-xs tracking-[0.14em] text-[#ffc1f0]">{project.categoryLabel}</p>
        <h1 className="mt-2 text-3xl font-semibold text-[#f8f8ff] sm:text-4xl">{project.name}</h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#f8f8ff]/78 sm:text-base">
          {project.description}
        </p>

        {project.role ? (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-[#f8f8ff] sm:text-xl">Role</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#f8f8ff]/78 sm:text-base">
              {project.role}
            </p>
          </div>
        ) : null}

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-lg font-semibold text-[#f8f8ff] sm:text-xl">Technologies</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[#ff4fd8]/35 bg-[#ff4fd8]/10 px-3 py-1.5 text-xs font-medium text-[#ffc1f0] sm:text-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/10 pt-8">
              <h2 className="text-lg font-semibold text-[#f8f8ff] sm:text-xl">Live Website</h2>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                {project.liveUrl}
              </a>
            </div>
            {project.githubUrl ? (
              <div className="border-t border-white/10 pt-8">
                <h2 className="text-lg font-semibold text-[#f8f8ff] sm:text-xl">GitHub</h2>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  {project.githubUrl}
                </a>
              </div>
            ) : null}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#f8f8ff] sm:text-xl">Features</h2>
            <ul className="mt-4 space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-[#f8f8ff]/78 sm:text-[0.95rem]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4fd8]" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-[#f8f8ff]">{project.screenshotsTitle}</h2>
        <p className="mt-2 text-sm text-[#f8f8ff]/70">{project.screenshotsDescription}</p>
        <IosAppScreenshots
          projectName={project.name}
          images={project.screenshots}
          imageAlts={project.screenshotAlts}
        />
      </section>
    </main>
  );
}
