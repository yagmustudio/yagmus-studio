import Link from "next/link";

const categories = [
  {
    title: "iOS Apps",
    status: "1 live · 1 in progress",
    description:
      "Yagmus Shop is live in the portfolio, while a second SwiftUI app is currently in development.",
    cta: "View iOS Projects",
    href: "/work/apps",
    active: true,
  },
  {
    title: "Web Projects",
    status: "1 live",
    description:
      "A modern portfolio website built with Next.js, TypeScript, Tailwind CSS and Framer Motion. ",
    cta: "View Web Projects",
    href: "/work/web",
    active: true,
  },
  {
    title: "Social Media Works",
    status: "Available now",
    description: "Content designs created for corporate brand accounts.",
    cta: "View Social Projects",
    href: "/work/social",
    active: true,
  },
];

export default function WorkCategories() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
      {categories.map((category) => (
        <Link key={category.href} href={category.href} className="block h-full">
          <article
            className={`premium-card group flex h-full flex-col rounded-[1.75rem] border p-6 ${
              category.active
                ? "border-[#6a4080]/40 bg-gradient-to-br from-[#4f2d5c]/12 via-white/[0.02] to-[#0f0f14]"
                : "border-white/10 bg-white/[0.02] hover:border-[#c0c0c0]/45"
            }`}
          >
            <p className="text-xs tracking-[0.14em] text-[#b8a0c4]">{category.status}</p>
            <h3 className="mt-2 text-xl font-semibold leading-tight text-[#f8f8ff] sm:text-2xl">
              {category.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#f8f8ff]/75 sm:text-[0.95rem]">
              {category.description}
            </p>
            <p className="mt-6 text-sm font-medium text-[#f8f8ff] group-hover:text-[#b8a0c4]">
              {category.cta} →
            </p>
          </article>
        </Link>
      ))}
    </div>
  );
}
