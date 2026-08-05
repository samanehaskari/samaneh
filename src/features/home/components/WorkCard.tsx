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
        "work-card grid w-full overflow-hidden rounded-[20px] bg-zinc-100 px-7 py-10 md:px-20 md:py-3 lg:min-h-96 lg:grid-cols-2 lg:items-center lg:gap-10 max-w-7xl",
        reverse && "work-card--reverse",
        className,
      )}
    >
      <div
        className={cn(
          "work-card-copy flex w-full max-w-lg flex-col items-start justify-center gap-9",
          reverse && "lg:order-2 lg:ml-auto",
        )}
      >
        <div className="flex flex-wrap gap-2.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="work-tag inline-flex items-center justify-center overflow-hidden rounded-full bg-neutral-200 px-3.5 py-1.5 font-sans text-sm leading-[1.2] font-light text-zinc-800 capitalize outline outline-1 -outline-offset-1 outline-violet-200/10"
            >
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
          className="work-card-cta w-fit !min-w-0 !bg-transparent px-8"
        >
          {worksCopy.cta}
        </Button>
      </div>

      <div
        className={cn(
          "work-card-media mt-8 w-full lg:mt-0 flex items-center justify-center",
          reverse && "lg:order-1",
        )}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={519}
          height={362}
          unoptimized
          sizes="(max-width: 1024px) 100vw, 519px"
          className="work-card-image block h-auto rounded lg:max-h-[calc(100%-2rem)] lg:object-contain lg:object-top"
        />
      </div>
    </article>
  );
}
