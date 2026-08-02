import type { StatCardProps } from "../components/StatCard";

export const aboutCopy = {
  title: "Short Description About me",
  body: "I was born in 1998, and ever since I was a kid, I've had an unstoppable passion for drawing and creating 3D crafts like model airplanes. I've always loved building creative things that stood out, and I'd constantly try to see the world from a different perspective.",
  cta: {
    label: "READ MORE",
    href: "/about",
  },
} as const;

export const aboutStats: StatCardProps[] = [
  {
    label: (
      <>
        successful
        <br />
        Projects
      </>
    ),
    value: "+45",
    unit: "projects",
    variant: "light",
    className: "md:self-start",
  },
  {
    label: "Experience",
    value: "+06",
    unit: "years",
    variant: "dark",
    className: "md:self-end md:-mt-10 lg:-mt-14",
    labelClassName: "top-[8.5rem]",
  },
];
