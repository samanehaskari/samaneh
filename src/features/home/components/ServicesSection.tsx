"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/shared/lib/gsap";
import { prefersReducedMotion } from "@/shared/lib/motion";

import { serviceCards, servicesCopy } from "../data/services";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      if (prefersReducedMotion()) return;

      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - section.clientWidth);

      gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section relative bg-white"
    >
      <div className="flex min-h-dvh flex-col justify-center py-16 md:py-20">
        <h2 className="mx-auto mb-12 max-w-content px-5 text-center font-display text-4xl font-light tracking-tight text-heading md:mb-16 md:px-8 md:text-5xl">
          {servicesCopy.title}
        </h2>

        <div ref={trackRef} className="services-track">
          {serviceCards.map((card) => (
            <ServiceCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
