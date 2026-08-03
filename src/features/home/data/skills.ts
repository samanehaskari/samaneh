export type SkillItem = {
  id: string;
  label: string;
  icon: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: SkillItem[];
};

export const skillsCopy = {
  title: "Let's Explore Popular Skills & Experiences",
  body: "A focused toolkit for building polished interfaces — from design systems and modern front-end stacks to performance, SEO, and measurement.",
} as const;

/** Colored Iconify icons from `skill-icons` / `devicon` collections */
export const skillCategories: SkillCategory[] = [
  {
    id: "front-end",
    title: "Front-End Development",
    skills: [
      { id: "javascript", label: "JavaScript", icon: "skill-icons:javascript" },
      { id: "typescript", label: "TypeScript", icon: "skill-icons:typescript" },
      { id: "react", label: "React.js", icon: "skill-icons:react-dark" },
      { id: "nextjs", label: "Next.js", icon: "skill-icons:nextjs-light" },
      { id: "html-css", label: "HTML / CSS", icon: "skill-icons:html" },
      {
        id: "tailwind",
        label: "Tailwind CSS",
        icon: "skill-icons:tailwindcss-dark",
      },
      {
        id: "mui",
        label: "Material UI",
        icon: "skill-icons:materialui-dark",
      },
      {
        id: "responsive",
        label: "Responsive Design",
        icon: "skill-icons:css",
      },
      {
        id: "components",
        label: "Components",
        icon: "skill-icons:styledcomponents",
      },
      { id: "rest", label: "REST APIs", icon: "skill-icons:postman" },
      { id: "sass", label: "Sass", icon: "skill-icons:sass" },
      { id: "redux", label: "Redux", icon: "skill-icons:redux" },
    ],
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    skills: [
      { id: "figma", label: "Figma", icon: "skill-icons:figma-dark" },
      {
        id: "ui-design",
        label: "UI Design",
        icon: "fluent-color:design-ideas-24",
      },
      {
        id: "ux",
        label: "UX Improvement",
        icon: "fluent-color:data-area-24",
      },
      {
        id: "design-systems",
        label: "Design Systems",
        icon: "devicon:storybook",
      },
      {
        id: "wireframes",
        label: "Prototyping",
        icon: "fluent-color:org-24",
      },
      {
        id: "responsive-ui",
        label: "Responsive UI",
        icon: "fluent-color:phone-laptop-24",
      },
      {
        id: "pixel-perfect",
        label: "Pixel Perfect",
        icon: "fluent-color:slide-text-sparkle-32",
      },
    ],
  },
  {
    id: "performance-seo",
    title: "Performance & SEO",
    skills: [
      {
        id: "cwv",
        label: "Core Web Vitals",
        icon: "skill-icons:vercel-light",
      },
      { id: "lighthouse", label: "Lighthouse", icon: "devicon:chrome" },
      {
        id: "web-perf",
        label: "Web Performance",
        icon: "skill-icons:vite-dark",
      },
      {
        id: "images",
        label: "Image Optimization",
        icon: "skill-icons:svg-dark",
      },
      {
        id: "lazy",
        label: "Lazy Loading",
        icon: "skill-icons:webpack-dark",
      },
      { id: "seo", label: "SEO", icon: "devicon:google" },
      {
        id: "gsc",
        label: "Search Console",
        icon: "skill-icons:gcp-light",
      },
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Monitoring",
    skills: [
      { id: "ga", label: "Analytics", icon: "devicon:google" },
      {
        id: "gtm",
        label: "Tag Manager",
        icon: "skill-icons:gcp-dark",
      },
      {
        id: "clarity",
        label: "Clarity",
        icon: "skill-icons:workers-dark",
      },
      { id: "errors", label: "Error Tracking", icon: "skill-icons:sentry" },
    ],
  },
  {
    id: "other",
    title: "Other Technologies",
    skills: [
      { id: "wordpress", label: "WordPress", icon: "skill-icons:wordpress" },
      { id: "wp-plugins", label: "WP Plugins", icon: "devicon:php" },
      { id: "git", label: "Git", icon: "skill-icons:git" },
      { id: "agile", label: "Agile", icon: "devicon:jira" },
    ],
  },
];
