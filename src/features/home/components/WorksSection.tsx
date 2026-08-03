"use client";

import { useEffect, useMemo, useRef, useState } from "react";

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
      className="works-section relative bg-white px-4 py-16 md:px-6 md:py-24 lg:px-8"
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
          {workFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={cn(
                "works-filter",
                activeFilter === filter.id && "is-active",
              )}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div ref={listRef} className="mt-12 flex flex-col gap-6 md:mt-16 md:gap-8">
          {filteredProjects.map((project, index) => (
            <WorkCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
