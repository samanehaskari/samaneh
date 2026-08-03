"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { cn } from "@/shared/lib/cn";
import { prefersReducedMotion } from "@/shared/lib/motion";

import type { ServiceCardData } from "../data/services";

type ServiceCardProps = {
  card: ServiceCardData;
  className?: string;
};

export function ServiceCard({ card, className }: ServiceCardProps) {
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(0);
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterRaf = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
      if (enterRaf.current) cancelAnimationFrame(enterRaf.current);
    };
  }, []);

  const onPointerEnter = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (prefersReducedMotion()) {
        setActive(true);
        return;
      }

      if (leaveTimer.current) {
        clearTimeout(leaveTimer.current);
        leaveTimer.current = null;
      }
      if (enterRaf.current) cancelAnimationFrame(enterRaf.current);

      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const diameter =
        Math.hypot(
          Math.max(x, rect.width - x),
          Math.max(y, rect.height - y),
        ) *
          2 +
        32;

      setLeaving(false);
      setActive(false);
      setOrigin({ x, y });
      setSize(Math.ceil(diameter));

      enterRaf.current = requestAnimationFrame(() => {
        enterRaf.current = requestAnimationFrame(() => {
          setActive(true);
          enterRaf.current = null;
        });
      });
    },
    [],
  );

  const onPointerLeave = useCallback(() => {
    if (prefersReducedMotion()) {
      setActive(false);
      return;
    }

    if (enterRaf.current) {
      cancelAnimationFrame(enterRaf.current);
      enterRaf.current = null;
    }

    setLeaving(true);
    setActive(false);
    leaveTimer.current = setTimeout(() => {
      setLeaving(false);
      leaveTimer.current = null;
    }, 700);
  }, []);

  return (
    <article
      className={cn(
        "service-card group flex items-center gap-1 overflow-hidden pr-4",
        active && "is-active",
        leaving && !active && "is-leaving",
        className,
      )}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <span
        aria-hidden
        className={cn(
          "service-card-ink",
          active && "is-active",
          leaving && !active && "is-leaving",
        )}
        style={{
          left: origin.x,
          top: origin.y,
          width: size,
          height: size,
        }}
      />

      <p className="service-card-number relative z-10 -ml-[17px] shrink-0 font-sans text-7xl font-light leading-none">
        {card.number}
      </p>
      <div className="relative z-10 flex min-w-0 flex-col items-start">
        <h3 className="service-card-title font-display text-2xl font-normal">
          {card.title}
        </h3>
        <p className="service-card-subtitle font-sans text-base font-light">
          {card.subtitle}
        </p>
      </div>
    </article>
  );
}
