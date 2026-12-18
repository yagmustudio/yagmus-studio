export type WebProject = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  metaDescription: string;
  role?: string;
  categoryLabel: string;
  coverImage: string;
  coverImageAlt: string;
  liveUrl: string;
  githubUrl?: string;
  technologies: string[];
  features: string[];
  screenshots: string[];
  screenshotAlts: string[];
  screenshotsTitle: string;
  screenshotsDescription: string;
};

export const webProjects: WebProject[] = [
  {
    slug: "smart-pedestrian-crossing",
    name: "Smart Pedestrian Crossing",
    tagline:
      "Interactive website for a smart pedestrian crossing graduation project, with a live signal demo and a simulator that mirrors the prototype's firmware.",
    description:
      "The project website for Smart Pedestrian Crossing, a graduation project by a ten-student, seven-discipline team at Istanbul Okan University. It explains a pedestrian signal that gives each person the time they need, lets visitors try the concept in a live demo, and runs the prototype's real timing rules in an in-browser Signal Lab.",
    metaDescription:
      "The project website for Smart Pedestrian Crossing, a graduation project at Istanbul Okan University, designed and developed with Next.js, TypeScript, Tailwind CSS, Motion, and GSAP.",
    role: "Website design and development, as part of a ten-student team. The hardware and the Arduino code were built by teammates.",
    categoryLabel: "Web · Interactive",
    coverImage: "/images/smart-pedestrian-crossing/cover.png",
    coverImageAlt: "Smart Pedestrian Crossing website hero during a 0.6 m/s concept demo run",
    liveUrl: "https://smart-pedestrian-crossing.vercel.app",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Motion (Framer Motion)",
      "GSAP ScrollTrigger",
      "Lenis",
      "Vitest",
      "Vercel",
    ],
    features: [
      "Interactive concept demo: walk time from walking speed",
      "Signal Lab: in-browser simulator mirroring the Arduino firmware",
      "Unit-tested signal engine in plain TypeScript",
      "Scroll-driven six-phase sequence with a separate mobile layout",
      "Timing diagram drawn from the firmware's constants",
      "Web Audio emulation of the crossing buzzer",
      "Smooth scrolling and zebra-stripe page transitions",
      "Keyboard navigation, live status announcements and reduced-motion support",
      "Image pipeline that strips location data from phone photos",
      "Generated Open Graph image, deployed on Vercel",
    ],
    screenshots: [
      "/images/smart-pedestrian-crossing/01.png",
      "/images/smart-pedestrian-crossing/02.png",
    ],
    screenshotAlts: [
      "Smart Pedestrian Crossing hero on desktop and phone during a 0.6 m/s concept demo run, with the walker on the crossing and the LED counting down",
      "Smart Pedestrian Crossing Signal Lab during a walk phase, and the scroll-driven six-phase sequence at phase 04, Walk",
    ],
    screenshotsTitle: "Website Screenshots",
    screenshotsDescription: "Selected views from the Smart Pedestrian Crossing website.",
  },
  {
    slug: "ataberk-visuals",
    name: "Ataberk Visuals",
    tagline:
      "A modern portfolio website for visual artist and VJ Ataberk Yücel, built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    description:
      "A modern portfolio website designed and developed for visual artist and VJ Ataberk Yücel. The project focuses on presenting selected works, collaborations, experience, and visual identity through an immersive, responsive, and performance-oriented web experience. It includes smooth page transitions, animated sections, optimized media assets, SEO configuration, custom domain deployment, and Vercel Analytics integration.",
    metaDescription:
      "A modern portfolio website designed and developed for visual artist and VJ Ataberk Yücel using Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    categoryLabel: "Web · Frontend",
    coverImage: "/images/ataberk/cover.png",
    coverImageAlt: "Ataberk Visuals portfolio website preview",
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
