"use client";

import { Icon } from "@/shared/components/ui/Icon";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { cn } from "@/shared/lib/cn";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { prefersReducedMotion } from "@/shared/lib/motion";

import { skillCategories, skillsCopy } from "../data/skills";
import { SkillCard } from "./SkillCard";

const totalSlides = skillCategories.length;
const DRAG_THRESHOLD_RATIO = 0.15;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const isDraggingRef = useRef(false);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const skipFirstReveal = useRef(true);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const goTo = useCallback((index: number, dir: 1 | -1) => {
    setDirection(dir);
    setActiveIndex(((index % totalSlides) + totalSlides) % totalSlides);
  }, []);

  const goPrev = useCallback(
    () => goTo(activeIndex - 1, -1),
    [activeIndex, goTo],
  );
  const goNext = useCallback(
    () => goTo(activeIndex + 1, 1),
    [activeIndex, goTo],
  );

  const applyEdgeResistance = useCallback((delta: number) => {
    const index = activeIndexRef.current;

    if (index === 0 && delta > 0) return delta * 0.35;
    if (index === totalSlides - 1 && delta < 0) return delta * 0.35;

    return delta;
  }, []);

  const finishDrag = useCallback(
    (delta: number) => {
      const width = viewportRef.current?.offsetWidth ?? 1;
      const threshold = width * DRAG_THRESHOLD_RATIO;
      const index = activeIndexRef.current;
      let newIndex = index;

      if (delta > threshold) newIndex = index - 1;
      else if (delta < -threshold) newIndex = index + 1;

      newIndex = ((newIndex % totalSlides) + totalSlides) % totalSlides;

      isDraggingRef.current = false;
      setIsDragging(false);

      if (newIndex !== index) {
        requestAnimationFrame(() => {
          goTo(newIndex, newIndex > index ? 1 : -1);
          setDragOffset(0);
        });
        return;
      }

      setDragOffset(0);
    },
    [goTo],
  );

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;

      dragStartX.current = event.clientX;
      isDraggingRef.current = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    [],
  );

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;

      const delta = event.clientX - dragStartX.current;
      setDragOffset(applyEdgeResistance(delta));
    },
    [applyEdgeResistance],
  );

  const onPointerUp = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      finishDrag(event.clientX - dragStartX.current);
    },
    [finishDrag],
  );

  const onPointerCancel = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      isDraggingRef.current = false;
      setIsDragging(false);
      setDragOffset(0);
    },
    [],
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      tl.from(".skills-panel", {
        y: 48,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
      })
        .from(
          ".skills-sparkle-a",
          {
            scale: 0.6,
            opacity: 0,
            rotate: -18,
            duration: 0.95,
          },
          "-=0.7",
        )
        .from(
          ".skills-sparkle-b",
          {
            scale: 0.7,
            opacity: 0,
            rotate: 12,
            duration: 0.9,
          },
          "-=0.75",
        )
        .from(
          ".skills-portrait",
          {
            x: -36,
            opacity: 0,
            filter: "blur(8px)",
            duration: 1.05,
          },
          "-=0.7",
        )
        .from(
          ".skills-intro > *",
          {
            y: 28,
            opacity: 0,
            filter: "blur(6px)",
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.7",
        )
        .from(
          ".skills-slide.is-active .skills-category-title span",
          {
            yPercent: 110,
            duration: 0.75,
            ease: "power4.out",
          },
          "-=0.45",
        )
        .from(
          ".skills-slide.is-active .skill-card",
          {
            y: 28,
            opacity: 0,
            scale: 0.92,
            rotate: -2,
            duration: 0.7,
            stagger: {
              each: 0.05,
              from: "start",
              grid: "auto",
            },
            ease: "back.out(1.4)",
          },
          "-=0.45",
        )
        .from(
          ".skills-controls > *",
          {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          "-=0.35",
        )
        .add(() => {
          gsap.to(".skills-sparkle-a", {
            y: -14,
            rotate: 8,
            duration: 3.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          gsap.to(".skills-sparkle-b", {
            y: 12,
            rotate: -6,
            duration: 4.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: 0.4,
          });
        });
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    if (skipFirstReveal.current) {
      skipFirstReveal.current = false;
      return;
    }

    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const slide = section.querySelector<HTMLElement>(
      ".skills-slide.is-active",
    );
    if (!slide) return;

    const title = slide.querySelector(".skills-category-title span");
    const cards = slide.querySelectorAll(".skill-card");
    const digit = section.querySelector(".skills-counter-digit");

    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .fromTo(
        title,
        { yPercent: direction > 0 ? 110 : -110 },
        { yPercent: 0, duration: 0.65, ease: "power4.out" },
      )
      .fromTo(
        cards,
        {
          y: direction > 0 ? 26 : -26,
          opacity: 0,
          scale: 0.9,
          rotate: direction > 0 ? 3 : -3,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.62,
          stagger: {
            each: 0.045,
            from: direction > 0 ? "start" : "end",
          },
          ease: "back.out(1.35)",
        },
        "-=0.4",
      )
      .fromTo(
        digit,
        { y: direction > 0 ? 12 : -12, opacity: 0, filter: "blur(4px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.4 },
        0,
      );
  }, [activeIndex, direction]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section relative bg-white px-4 py-16 [--skills-card-w:119px] [--skills-ease:cubic-bezier(0.22,1,0.36,1)] [--skills-gap:1.25rem] md:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-content">
        <div className="skills-panel grid gap-8 overflow-hidden rounded-[2rem] bg-surface-dark px-6 py-10 md:gap-10 md:rounded-[2.75rem] md:px-10 md:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2.8fr)] lg:items-end lg:gap-10 lg:px-12 lg:pt-16 lg:pb-0 2xl:grid-cols-[minmax(0,1.4fr)_minmax(0,2.6fr)]">
          <div className="skills-portrait-wrap relative mx-auto w-full max-w-md lg:mx-0 lg:max-h-[40rem] lg:max-w-none">
            <Image
              src="/images/glassy-dark-star.png"
              alt=""
              aria-hidden
              unoptimized
              width={280}
              height={280}
              className="skills-sparkle skills-sparkle-a pointer-events-none absolute top-[2%] left-[-4%] z-0 h-36 w-36 object-contain opacity-95 [will-change:transform] md:h-48 md:w-48 lg:top-[0%] lg:left-[-8%] lg:h-60 lg:w-60"
            />
            <Image
              src="/images/glassy-dark-star.png"
              alt=""
              aria-hidden
              unoptimized
              width={160}
              height={160}
              className="skills-sparkle skills-sparkle-b pointer-events-none absolute right-[-2%] bottom-[10%] z-0 h-20 w-20 object-contain opacity-70 blur-[2px] [will-change:transform] md:h-28 md:w-28 lg:right-[0%] lg:bottom-[12%] lg:h-32 lg:w-32 lg:blur-[3px]"
            />
            <div className="skills-portrait relative z-10 w-full leading-none [will-change:transform]">
              <Image
                src="/images/skils-portrait.png"
                alt="Samaneh Askari"
                width={681}
                height={1017}
                unoptimized
                sizes="(max-width: 1024px) 420px, 560px"
                className="h-auto w-full object-contain object-bottom lg:mx-auto lg:max-h-[40rem] lg:w-auto lg:max-w-full"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-10 pb-2 md:pb-4 lg:gap-12 lg:pb-16">
            <div className="skills-intro w-full">
              <h2 className="font-display text-3xl font-light tracking-tight text-white md:text-4xl lg:text-[2.75rem] lg:leading-tight">
                {skillsCopy.title}
              </h2>
              <p className="mt-4 font-sans text-base font-light leading-relaxed text-white/70 md:text-lg">
                {skillsCopy.body}
              </p>
            </div>

            <div className="skills-slider min-w-0">
              <div
                ref={viewportRef}
                className={cn(
                  "skills-viewport w-full overflow-hidden touch-pan-y select-none",
                  isDragging ? "cursor-grabbing" : "cursor-grab",
                )}
                aria-live="polite"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerCancel}
              >
                <div
                  className={cn(
                    "skills-track flex w-full [will-change:transform]",
                    !isDragging &&
                      "transition-transform duration-700 ease-[var(--skills-ease)] motion-reduce:transition-none",
                  )}
                  style={{
                    transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
                  }}
                >
                  {skillCategories.map((category, index) => (
                    <div
                      key={category.id}
                      className={`skills-slide w-full min-w-0 shrink-0 grow-0 basis-full${index === activeIndex ? " is-active" : ""}`}
                      aria-hidden={index !== activeIndex}
                    >
                      <h3 className="skills-category-title mb-5 overflow-hidden font-display text-xl font-normal text-white md:mb-6 md:text-2xl">
                        <span className="inline-block">{category.title}</span>
                      </h3>
                      <div className="skills-grid grid grid-cols-[repeat(2,119px)] justify-start gap-5 sm:grid-cols-[repeat(3,119px)] xl:grid-cols-6 xl:gap-4 2xl:gap-5 px-1">
                        {category.skills.map((skill) => (
                          <SkillCard key={skill.id} skill={skill} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="skills-controls mt-8 flex w-[258px] max-w-full items-center justify-between gap-4 sm:w-[397px] xl:w-full">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="skills-nav-btn cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-transparent text-white transition-[background-color,border-color,transform] duration-300 ease-[var(--skills-ease)] hover:border-white/35 hover:bg-white/10 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/45 motion-reduce:transition-none"
                    aria-label="Previous skills category"
                    onClick={goPrev}
                  >
                    <Icon icon="mdi:chevron-left" width={22} height={22} />
                  </button>
                  <button
                    type="button"
                    className="skills-nav-btn cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-transparent text-white transition-[background-color,border-color,transform] duration-300 ease-[var(--skills-ease)] hover:border-white/35 hover:bg-white/10 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/45 motion-reduce:transition-none"
                    aria-label="Next skills category"
                    onClick={goNext}
                  >
                    <Icon icon="mdi:chevron-right" width={22} height={22} />
                  </button>
                </div>

                <p
                  className="skills-counter inline-flex min-w-18 items-center justify-center overflow-hidden rounded-full border border-white/20 px-[0.85rem] py-[0.45rem] font-sans text-sm font-light text-white/90 tabular-nums"
                  aria-live="polite"
                >
                  <span className="skills-counter-digit inline-block text-white">
                    {pad(activeIndex + 1)}
                  </span>
                  <span className="mx-1.5 opacity-55">/</span>
                  <span className="opacity-55">{pad(totalSlides)}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
