import type { ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

export type StatCardProps = {
  label: ReactNode;
  value: string;
  unit: string;
  variant: "light" | "dark";
  className?: string;
  labelClassName?: string;
};

function parseStatValue(value: string) {
  const match = value.match(/^(\D*)(\d+)$/);
  if (!match) {
    return { prefix: "", target: 0, pad: 0, fallback: value };
  }

  const [, prefix, digits] = match;
  return {
    prefix,
    target: Number(digits),
    pad: digits.length,
    fallback: value,
  };
}

export function StatCard({
  label,
  value,
  unit,
  variant,
  className,
  labelClassName,
}: StatCardProps) {
  const { prefix, target, pad, fallback } = parseStatValue(value);

  return (
    <div className={cn("about-stat relative h-52 w-64", className)}>
      <div
        className={cn(
          "about-stat-card",
          variant === "light"
            ? "about-stat-card--light"
            : "about-stat-card--dark",
        )}
      />

      <div className="about-stat-notch">
        <p
          className="about-stat-value relative z-10 font-display text-4xl font-normal leading-none text-neutral-800"
          data-target={target}
          data-prefix={prefix}
          data-pad={pad}
        >
          {fallback}
        </p>
        <p className="relative z-10 text-center font-sans text-base font-light tracking-widest text-neutral-800/70">
          {unit}
        </p>
      </div>

      <p
        className={cn(
          "absolute top-25 left-[26px] z-10 font-sans text-3xl font-light leading-snug",
          variant === "light" ? "text-neutral-800" : "text-zinc-100",
          labelClassName,
        )}
      >
        {label}
      </p>
    </div>
  );
}
