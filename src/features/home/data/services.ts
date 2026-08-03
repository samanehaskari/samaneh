export type ServiceCardData = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
};

export const servicesCopy = {
  title: "My Quality Services",
} as const;

export const serviceCards: ServiceCardData[] = [
  {
    id: "website-design",
    number: "01",
    title: "Website Design",
    subtitle: "Interfaces that feel effortless",
  },
  {
    id: "web-development",
    number: "02",
    title: "Web Development",
    subtitle: "Built fast, built to last",
  },
  {
    id: "product-design",
    number: "03",
    title: "Product Design",
    subtitle: "From idea to polished product",
  },
  {
    id: "brand-identity",
    number: "04",
    title: "Brand Identity",
    subtitle: "A look people remember",
  },
  {
    id: "ui-systems",
    number: "05",
    title: "UI Systems",
    subtitle: "Consistent, scalable components",
  },
  {
    id: "motion-design",
    number: "06",
    title: "Motion Design",
    subtitle: "Subtle moves, stronger impact",
  },
  {
    id: "landing-pages",
    number: "07",
    title: "Landing Pages",
    subtitle: "Designed to convert visitors",
  },
  {
    id: "design-audit",
    number: "08",
    title: "Design Audit",
    subtitle: "Clarity through honest review",
  },
];
