"use client";

import { useRef } from "react";

import { Button } from "@/shared/components";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { prefersReducedMotion } from "@/shared/lib/motion";

import { aboutCopy, aboutStats } from "../data/about";
import { StatCard } from "./StatCard";

export function AboutSection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const trigger = {
        trigger: rootRef.current,
        start: "top 75%",
      };

      gsap.from(".about-copy > *", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: trigger,
      });

      gsap.from(".about-stat", {
        y: 48,
        opacity: 0,
        duration: 0.95,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: { ...trigger, start: "top 70%" },
      });

      gsap.utils.toArray<HTMLElement>(".about-stat-value").forEach((el, index) => {
        const target = Number(el.dataset.target ?? 0);
        const prefix = el.dataset.prefix ?? "";
        const pad = Number(el.dataset.pad ?? 0);
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          duration: 1.6,
          delay: index * 0.16,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 70%",
            once: true,
          },
          onStart: () => {
            counter.value = 0;
            el.textContent = `${prefix}${String(0).padStart(pad, "0")}`;
          },
          onUpdate: () => {
            el.textContent = `${prefix}${String(Math.round(counter.value)).padStart(pad, "0")}`;
          },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="about"
      className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-content items-center gap-12 md:grid-cols-[1.15fr_1fr] md:gap-14 lg:gap-16">
        <div className="about-copy inline-flex w-full flex-col items-start gap-7">
          <div className="flex w-full flex-col items-start gap-6">
            <h2 className="w-full font-display text-5xl font-light text-neutral-800">
              {aboutCopy.title}
            </h2>
            <p className="w-full text-justify font-sans text-base font-light leading-8 text-neutral-800 opacity-80">
              {aboutCopy.body}
            </p>
          </div>
          <Button
            href={aboutCopy.cta.href}
            variant="outline"
            className="about-read-more text-base font-normal"
          >
            {aboutCopy.cta.label}
          </Button>
        </div>

        <div className="relative mx-auto flex w-full max-w-lg flex-col gap-2 md:mx-0 md:max-w-none">
          {aboutStats.map((stat) => (
            <StatCard key={stat.value} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
