"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/shared/lib/gsap";
import { prefersReducedMotion } from "@/shared/lib/motion";

import { serviceCards, servicesCopy } from "../data/services";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".service-card", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="services-section relative bg-white px-4 py-16 md:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-content">
        <h2 className="mb-12 text-center font-display text-4xl font-light tracking-tight text-heading md:mb-16 md:text-5xl">
          {servicesCopy.title}
        </h2>

        <div className="services-grid">
          {serviceCards.map((card) => (
            <ServiceCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
