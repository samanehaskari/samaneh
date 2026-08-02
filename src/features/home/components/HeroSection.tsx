"use client";

import Image from "next/image";
import { useRef } from "react";

import { Button } from "@/shared/components";
import { gsap, useGSAP } from "@/shared/lib/gsap";
import { prefersReducedMotion } from "@/shared/lib/motion";

import { heroCopy } from "../data/hero";

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-greeting", {
          y: 28,
          opacity: 0,
          filter: "blur(10px)",
          duration: 0.85,
        })
        .from(
          ".hero-title-line",
          {
            yPercent: 115,
            duration: 0.95,
            stagger: 0.14,
            ease: "power4.out",
          },
          "-=0.45",
        )
        .from(
          ".hero-portrait",
          {
            y: 56,
            opacity: 0,
            scale: 1.05,
            duration: 1.25,
          },
          "-=0.95",
        )
        .from(
          ".hero-sparkle",
          {
            scale: 0.55,
            opacity: 0,
            duration: 0.9,
            stagger: 0.18,
            ease: "back.out(1.6)",
          },
          "-=1.05",
        )
        .from(
          ".hero-cta-btn",
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          },
          "-=0.55",
        );

      gsap.to(".hero-sparkle-a", {
        y: -16,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-sparkle-b", {
        y: 14,
        duration: 4.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      });
    },
    { scope: rootRef },
  );

  const { greeting, titleLines, portrait, sparkles, actions } = heroCopy;

  return (
    <section ref={rootRef} className="px-4 pb-8 md:px-6 md:pb-10 lg:px-8">
      <div className="relative mx-auto w-full max-w-content">
        <div className="hero-panel relative flex min-h-155 flex-col overflow-hidden rounded-4xl bg-linear-to-l from-[#919191] via-[#C6C4C6] to-[#F4F0F5] lg:min-h-160">
          <Image
            src={sparkles.left.src}
            alt=""
            aria-hidden
            unoptimized
            width={sparkles.left.width}
            height={sparkles.left.height}
            className="hero-sparkle hero-sparkle-a pointer-events-none absolute bottom-[-6%] left-[12%] z-0 h-44 w-44 object-contain md:left-[16%] md:h-60 md:w-60 lg:bottom-[-4%] lg:left-[20%] lg:h-72 lg:w-72"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute top-[18%] right-[34%] z-0 md:top-[22%] md:right-[36%] lg:right-[40%]"
          >
            <Image
              src={sparkles.right.src}
              alt=""
              unoptimized
              width={sparkles.right.width}
              height={sparkles.right.height}
              className="hero-sparkle hero-sparkle-b h-24 w-24 object-contain md:h-36 md:w-36 lg:h-44 lg:w-44"
            />
          </div>

          <div className="relative z-10 grid flex-1 grid-cols-1 gap-10 md:grid-cols-2">
            <div className="flex flex-col justify-center px-8 pb-28 pt-12 sm:px-10 md:px-14 md:pb-32 md:pt-14">
              <p className="hero-greeting font-sans text-body font-normal text-neutral-800">
                {greeting}
              </p>
              <h1 className="hero-title mt-2 font-display md:mt-3">
                {titleLines.map((line) => (
                  <span key={line} className="hero-title-mask">
                    <span className="hero-title-line">{line}</span>
                  </span>
                ))}
              </h1>
            </div>

            <div className="relative flex items-end justify-center self-end px-4 md:justify-end md:px-4 lg:px-2">
              <div className="hero-portrait relative aspect-566/561 w-full max-w-70 md:max-w-100 lg:h-140.25 lg:w-141.5 lg:max-w-none lg:-translate-x-16">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  priority
                  unoptimized
                  className="h-full w-full object-contain object-bottom"
                  sizes="(max-width: 1024px) 400px, 566px"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-cta absolute bottom-0 left-0 z-20">
          <div className="hero-cutout">
            <div className="flex flex-wrap items-center gap-3">
              {actions.map((action) => (
                <Button
                  key={action.href}
                  href={action.href}
                  variant={action.variant}
                  icon={action.icon}
                  className={action.className}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
