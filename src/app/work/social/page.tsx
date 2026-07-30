import type { Metadata } from "next";
import Link from "next/link";

import SocialProjectCard from "@/components/SocialProjectCard";
import { socialProjects } from "@/data/socialProjects";

export const metadata: Metadata = {
  title: "Social Media Works",
  description:
    "Selected corporate social media designs, visual content systems, campaign work, and client projects by Yagmus Studio.",
};

export default function SocialProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href="/#work"
        className="inline-flex rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-[#f8f8ff] transition hover:border-[#ff4fd8]/50"
      >
        ← Back to Work
      </Link>
      <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h1 className="text-3xl font-semibold text-[#f8f8ff] sm:text-4xl">Social Media Works</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#f8f8ff]/76 sm:text-base">
          Corporate social media accounts, visual content systems, campaign designs, and selected
          client work.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {socialProjects.map((project) => (
            <SocialProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
