import type { Metadata } from "next";
import Link from "next/link";

import WebProjectCard from "@/components/WebProjectCard";
import { webProjects } from "@/data/webProjects";

export const metadata: Metadata = {
  title: "Web Projects",
  description:
    "Web experiences designed and developed by Yagmus Studio, including the Smart Pedestrian Crossing project website and the Ataberk Visuals portfolio website.",
};

export default function WebProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href="/#work"
        className="inline-flex rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-[#f8f8ff] transition hover:border-[#ff4fd8]/50"
      >
        ← Back to Work
      </Link>
      <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h1 className="text-3xl font-semibold text-[#f8f8ff] sm:text-4xl">Web Projects</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#f8f8ff]/76 sm:text-base">
          Showcasing web experiences designed and developed with modern frontend technologies, with
          a focus on visual identity, interaction, responsiveness, and performance.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {webProjects.map((project) => (
            <WebProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
