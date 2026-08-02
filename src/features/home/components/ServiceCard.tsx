import Image from "next/image";

import { cn } from "@/shared/lib/cn";

import type { ServiceCardData } from "../data/services";

type ServiceCardProps = {
  card: ServiceCardData;
  className?: string;
};

export function ServiceCard({ card, className }: ServiceCardProps) {
  const isDark = card.variant === "dark";

  return (
    <article
      className={cn(
        "service-card group relative flex shrink-0 flex-col overflow-hidden",
        isDark ? "service-card--dark" : "service-card--light",
        className,
      )}
    >
      <Image
        src={card.image.src}
        alt={card.image.alt}
        fill
        sizes="(max-width: 768px) 280px, 328px"
        className="service-card-media object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      <div
        className={cn(
          "service-card-scrim pointer-events-none absolute inset-0",
          isDark ? "service-card-scrim--dark" : "service-card-scrim--light",
        )}
      />

      <div
        className={cn(
          "service-card-badge absolute top-5 left-5 z-10 flex h-10 w-10 items-center justify-center rounded-full font-display text-body font-light md:top-6 md:left-6",
          isDark
            ? "bg-white/15 text-white backdrop-blur-sm"
            : "bg-zinc-800/90 text-white",
        )}
      >
        {card.number}
      </div>

      <div className="relative z-10 mt-auto px-6 pb-7 md:px-7 md:pb-8">
        {card.lines.map((line) => (
          <p
            key={line}
            className="font-sans text-[1.35rem] font-light leading-tight tracking-tight text-white md:text-[1.5rem]"
          >
            {line}
          </p>
        ))}
      </div>
    </article>
  );
}
