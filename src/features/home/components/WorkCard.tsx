import Image from "next/image";

import { Button } from "@/shared/components";
import { cn } from "@/shared/lib/cn";

import { worksCopy, type WorkProject } from "../data/works";

type WorkCardProps = {
  project: WorkProject;
  reverse?: boolean;
  className?: string;
};

export function WorkCard({ project, reverse = false, className }: WorkCardProps) {
  return (
    <article
      className={cn(
        "work-card",
        reverse && "work-card--reverse",
        className,
      )}
    >
      <div className="work-card-copy">
        <div className="flex flex-wrap gap-2.5">
          {project.tags.map((tag) => (
            <span key={tag} className="work-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col items-start gap-1.5">
          <h3 className="work-card-title font-display text-3xl font-light capitalize tracking-tight text-neutral-800 md:text-4xl">
            {project.title}
          </h3>
          <p className="work-card-desc font-sans text-base font-light leading-6 text-neutral-800/90">
            {project.description}
          </p>
        </div>

        <Button
          href={project.href}
          variant="outline"
          className="work-card-cta min-w-44 bg-transparent"
        >
          {worksCopy.cta}
        </Button>
      </div>

      <div className="work-card-media">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={519}
          height={362}
          unoptimized
          sizes="(max-width: 1024px) 100vw, 519px"
          className="work-card-image"
        />
      </div>
    </article>
  );
}
