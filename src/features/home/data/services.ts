export type ServiceVariant = "light" | "dark";

export type ServiceCardData = {
  id: string;
  number: string;
  lines: readonly [string, string];
  variant: ServiceVariant;
  image: {
    src: string;
    alt: string;
  };
};

export const servicesCopy = {
  title: "My Quality Services",
} as const;

export const serviceCards: ServiceCardData[] = [
  {
    id: "website-design",
    number: "1",
    lines: ["Website Design", "Application Design"],
    variant: "light",
    image: {
      src: "/images/services/website-design.jpg",
      alt: "Website and application design workspace",
    },
  },
  {
    id: "web-development",
    number: "2",
    lines: ["Web Development", "Performance Marketing"],
    variant: "dark",
    image: {
      src: "/images/services/web-development.jpg",
      alt: "Web development code on screen",
    },
  },
  {
    id: "product-design",
    number: "3",
    lines: ["Product Design", "Visual Design"],
    variant: "light",
    image: {
      src: "/images/services/product-design.jpg",
      alt: "Product and visual design process",
    },
  },
  {
    id: "brand-identity",
    number: "4",
    lines: ["Brand Identity", "Logo Design"],
    variant: "dark",
    image: {
      src: "/images/services/brand-identity.jpg",
      alt: "Brand identity and logo design",
    },
  },
  {
    id: "ui-systems",
    number: "5",
    lines: ["UI Systems", "Design Tokens"],
    variant: "light",
    image: {
      src: "/images/services/ui-systems.jpg",
      alt: "UI systems and design components",
    },
  },
  {
    id: "motion-design",
    number: "6",
    lines: ["Motion Design", "Micro Interactions"],
    variant: "dark",
    image: {
      src: "/images/services/motion-design.jpg",
      alt: "Abstract motion and visual design",
    },
  },
  {
    id: "landing-pages",
    number: "7",
    lines: ["Landing Pages", "Conversion Design"],
    variant: "light",
    image: {
      src: "/images/services/landing-pages.jpg",
      alt: "Landing page and conversion design",
    },
  },
  {
    id: "design-audit",
    number: "8",
    lines: ["Design Audit", "UX Research"],
    variant: "dark",
    image: {
      src: "/images/services/design-audit.jpg",
      alt: "UX research and design audit session",
    },
  },
];
