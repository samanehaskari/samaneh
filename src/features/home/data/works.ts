export type WorkCategory =
  | "web-development"
  | "graphic-design"
  | "ui-ux";

export type WorkFilterId = "all" | WorkCategory;

export type WorkProject = {
  id: string;
  title: string;
  description: string;
  tags: readonly string[];
  categories: readonly WorkCategory[];
  image: {
    src: string;
    alt: string;
  };
  href: string;
};

export const worksCopy = {
  title: "My recent Works",
  cta: "View Project",
  viewAll: {
    label: "View All Projects",
    href: "/projects",
  },
} as const;

export const workFilters: { id: WorkFilterId; label: string; icon: string }[] = [
  { id: "all", label: "All Projects", icon: "solar:widget-5-linear" },
  { id: "web-development", label: "Web Development", icon: "solar:code-linear" },
  { id: "graphic-design", label: "Graphic Design", icon: "solar:palette-linear" },
  { id: "ui-ux", label: "UI / UX", icon: "solar:figma-linear" },
];

export const workProjects: WorkProject[] = [
  {
    id: "alireza-ghorbani",
    title: "Alireza Ghorbani Website",
    description:
      "A polished personal brand site with a clear story, refined type, and a conversion-focused layout for a professional presence.",
    tags: ["UI UX", "Web Development"],
    categories: ["ui-ux", "web-development"],
    image: {
      src: "/images/recent-works/recent-work-one.png",
      alt: "Alireza Ghorbani website mockup on laptop",
    },
    href: "/projects/alireza-ghorbani",
  },
  {
    id: "tejyar",
    title: "Tejyar",
    description:
      "Product experience design for a modern platform — structured flows, consistent components, and a calm visual system.",
    tags: ["UI UX", "Product Design"],
    categories: ["ui-ux"],
    image: {
      src: "/images/recent-works/recent-work-one.png",
      alt: "Tejyar product design mockup on laptop",
    },
    href: "/projects/tejyar",
  },
  {
    id: "nova-studio",
    title: "Nova Studio Landing",
    description:
      "A high-impact landing page built to showcase services, guide visitors, and drive inquiries with clear visual hierarchy.",
    tags: ["Web Development", "UI UX"],
    categories: ["web-development", "ui-ux"],
    image: {
      src: "/images/recent-works/recent-work-one.png",
      alt: "Nova Studio landing page mockup",
    },
    href: "/projects/nova-studio",
  },
  {
    id: "pulse-identity",
    title: "Pulse Brand Identity",
    description:
      "A cohesive visual identity with logo system, color language, and digital applications that feel modern and memorable.",
    tags: ["Graphic Design", "UI UX"],
    categories: ["graphic-design", "ui-ux"],
    image: {
      src: "/images/recent-works/recent-work-one.png",
      alt: "Pulse brand identity visual mockup",
    },
    href: "/projects/pulse-identity",
  },
];
