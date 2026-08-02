export const heroCopy = {
  greeting: "Hi there, I'm Samaneh",
  titleLines: ["Frontend Developer", "UI UX Designer"] as const,
  portrait: {
    src: "/images/hero-portrait.png",
    alt: "Samaneh Askari",
    width: 566,
    height: 561,
  },
  sparkles: {
    left: {
      src: "/images/glassy-shape-left.png",
      width: 273,
      height: 273,
    },
    right: {
      src: "/images/glassy-shape-right.png",
      width: 169,
      height: 169,
    },
  },
  actions: [
    {
      label: "DOWNLOAD CV",
      href: "/cv.pdf",
      icon: "mdi:download" as const,
      variant: "solid" as const,
      className: "hero-cta-btn min-w-0 px-5 sm:min-w-44",
    },
    {
      label: "HIRE ME",
      href: "/contact",
      icon: undefined,
      variant: "outline" as const,
      className: "hero-cta-btn min-w-0 px-6 sm:min-w-40",
    },
  ],
};
