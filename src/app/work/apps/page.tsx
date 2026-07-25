import type { Metadata } from "next";
import Link from "next/link";

import IosAppCard, { IosAppComingSoonCard } from "@/components/IosAppCard";
import { iosProjects } from "@/data/iosProjects";

export const metadata: Metadata = {
  title: "iOS Apps",
  description: "iOS app projects by Yagmus Studio, including Yagmus Shop built with SwiftUI.",
};

export default function AppsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href="/#work"
        className="inline-flex rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-sm text-[#f8f8ff] transition hover:border-[#ff4fd8]/50"
      >
        ← Back to Work
      </Link>
      <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h1 className="text-3xl font-semibold text-[#f8f8ff] sm:text-4xl">iOS Apps</h1>
        <p className="mt-3 max-w-3xl text-sm text-[#f8f8ff]/76 sm:text-base">
          Showcasing my iOS projects built with SwiftUI. Yagmus Shop is now live in my portfolio,
          while I continue developing my second iOS app.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {iosProjects.map((project) => (
            <IosAppCard key={project.slug} project={project} />
          ))}
          <IosAppComingSoonCard label="App 02 — Coming Soon" />
        </div>
      </section>
    </main>
  );
}
