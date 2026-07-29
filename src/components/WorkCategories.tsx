import Link from "next/link";

const categories = [
  {
    title: "Social Media Works",
    status: "Available now",
    description: "Content designs created for corporate brand accounts.",
    cta: "View Social Projects",
    href: "#social-projects",
    active: true,
  },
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
];

export default function WorkCategories() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
      {categories.map((item) => {
        const commonClass =
          "premium-card group flex h-full flex-col rounded-[1.75rem] border p-6";
        const classes = item.active
          ? `${commonClass} border-[#6a4080]/40 bg-gradient-to-br from-[#4f2d5c]/12 via-white/[0.02] to-[#0f0f14]`
          : `${commonClass} border-white/10 bg-white/[0.02] hover:border-[#c0c0c0]/45`;

        const content = (
          <article className={classes}>
            <p className="text-xs tracking-[0.14em] text-[#b8a0c4]">{item.status}</p>
            <h3 className="mt-2 text-xl font-semibold leading-tight text-[#f8f8ff] sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#f8f8ff]/75 sm:text-[0.95rem]">
              {item.description}
            </p>
            <p className="mt-6 text-sm font-medium text-[#f8f8ff] group-hover:text-[#b8a0c4]">
              {item.cta} →
            </p>
          </article>
        );

        if (item.href.startsWith("#")) {
          return (
            <a key={item.title} href={item.href} className="block h-full">
              {content}
            </a>
          );
        }

        return (
          <Link key={item.title} href={item.href} className="block h-full">
            {content}
          </Link>
        );
      })}
    </div>
  );
}
