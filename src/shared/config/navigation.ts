export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Me", href: "/#about" },
  { label: "Services", href: "/#services" },
];

export const contactCta = {
  label: "Let's Talk",
  href: "/contact",
  icon: "solar:plain-linear",
} as const;
