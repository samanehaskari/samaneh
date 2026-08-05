"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Icon } from "@/shared/components/ui/Icon";
import { Button } from "@/shared/components";
import { cn } from "@/shared/lib/cn";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { prefersReducedMotion } from "@/shared/lib/motion";

import {
  workFilters,
  workProjects,
  worksCopy,
  type WorkFilterId,
} from "../data/works";
import { WorkCard } from "./WorkCard";

export function WorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<WorkFilterId>("all");
  const skipFilterAnim = useRef(true);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return workProjects;
    return workProjects.filter((project) =>
      project.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".works-heading", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".works-filter", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
        },
      });

      gsap.from(".work-card", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
        },
      });

      gsap.from(".works-view-all", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    if (skipFilterAnim.current) {
      skipFilterAnim.current = false;
      return;
    }

    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;

    const cards = list.querySelectorAll(".work-card");
    gsap.fromTo(
      cards,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      },
    );
  }, [activeFilter]);

  return (
    <section
      ref={sectionRef}
      id="works"
      className="works-section relative bg-white px-4 py-16 [--works-ease:cubic-bezier(0.22,1,0.36,1)] md:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-content">
        <h2 className="works-heading text-center font-display text-4xl font-light tracking-tight text-heading md:text-5xl">
          {worksCopy.title}
        </h2>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 md:mt-10 md:gap-3"
          role="tablist"
          aria-label="Project filters"
        >
          {workFilters.map((filter) => {
            const isActive = activeFilter === filter.id;

            return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={cn(
                "works-filter inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 font-sans text-sm leading-none font-light transition-[background-color,border-color,color,transform] duration-300 ease-[var(--works-ease)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading/35 motion-reduce:transition-none",
                isActive
                  ? "is-active border-[#2E2E2E] bg-[#2E2E2E] text-white"
                  : "border-zinc-300 bg-transparent text-zinc-700 hover:border-zinc-400",
              )}
              onClick={() => setActiveFilter(filter.id)}
            >
              <Icon icon={filter.icon} width={16} height={16} aria-hidden />
              {filter.label}
            </button>
            );
          })}
        </div>

        <div ref={listRef} className="mt-4 flex flex-col items-center gap-6 md:mt-16 md:gap-8">
          {filteredProjects.map((project, index) => (
            <WorkCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
            />
          ))}
        </div>

        <div className="works-view-all mt-12 flex justify-center md:mt-16">
          <Button
            href={worksCopy.viewAll.href}
            variant="outline"
            icon="lucide:arrow-up-right"
            iconPosition="end"
          >
            {worksCopy.viewAll.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
