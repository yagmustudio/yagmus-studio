export type WebProject = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  categoryLabel: string;
  coverImage: string;
  liveUrl: string;
  githubUrl: string;
  technologies: string[];
  features: string[];
  screenshots: string[];
  screenshotAlts: string[];
  screenshotsTitle: string;
  screenshotsDescription: string;
};

export const webProjects: WebProject[] = [
  {
    slug: "ataberk-visuals",
    name: "Ataberk Visuals",
    tagline:
      "A modern portfolio website for visual artist and VJ Ataberk Yücel, built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    description:
      "A modern portfolio website designed and developed for visual artist and VJ Ataberk Yücel. The project focuses on presenting selected works, collaborations, experience, and visual identity through an immersive, responsive, and performance-oriented web experience. It includes smooth page transitions, animated sections, optimized media assets, SEO configuration, custom domain deployment, and Vercel Analytics integration.",
    categoryLabel: "Web · Frontend",
    coverImage: "/images/ataberk/cover.png",
    liveUrl: "https://ataberkvisuals.com",
    githubUrl: "https://github.com/yagmustudio/Ataberk-Visuals",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    features: [
      "Responsive design",
      "Smooth page transitions",
      "Animated interactions",
      "Selected work showcase",
      "Selected collaborations",
      "Media optimization",
      "SEO configuration",
      "Custom domain",
      "Vercel Analytics",
    ],
    screenshots: ["/images/ataberk/01.png", "/images/ataberk/02.png"],
    screenshotAlts: [
      "Ataberk Visuals homepage and portfolio overview",
      "Ataberk Visuals selected work and project detail views",
    ],
    screenshotsTitle: "Website Screenshots",
    screenshotsDescription: "Selected views from the Ataberk Visuals portfolio website.",
  },
];

export const webProjectsBySlug = new Map(
  webProjects.map((project) => [project.slug, project]),
);
