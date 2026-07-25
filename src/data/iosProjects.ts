export type IosProject = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logoImage: string;
  githubUrl?: string;
  technologies: string[];
  features: string[];
  screenshots: string[];
};

export const iosProjects: IosProject[] = [
  {
    slug: "yagmus-shop",
    name: "Yagmus Shop",
    tagline:
      "A modern shopping app built with SwiftUI, featuring REST API integration, product listing, category filtering, search, favorites, and cart functionality.",
    description:
      "A modern shopping app built with SwiftUI. The app integrates a REST API to fetch and display product data, with features including product listing, category filtering, search, favorites, and cart management using SwiftData.",
    logoImage: "/images/shopping-app/03.png",
    githubUrl: "https://github.com/yagmustudio/YagmusShop-iOS",
    technologies: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "REST API",
      "DummyJSON API",
    ],
    features: [
      "Product listing",
      "Category filtering",
      "Search",
      "Favorites",
      "Cart",
      "Product details",
    ],
    screenshots: [
      "/images/shopping-app/01.png",
      "/images/shopping-app/02.png",
    ],
  },
];

export const iosProjectsBySlug = new Map(
  iosProjects.map((project) => [project.slug, project]),
);
