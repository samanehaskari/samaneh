"use client";

import { Icon as IconifyIcon, type IconProps } from "@iconify/react/offline";

import "@/shared/lib/iconify";

export function Icon({ icon, id, ...props }: IconProps) {
  const stableId =
    id ?? (typeof icon === "string" ? icon.replace(/[:]/g, "-") : undefined);

  return (
    <IconifyIcon
      icon={icon}
      id={stableId}
      {...props}
      suppressHydrationWarning
    />
  );
}

export type { IconProps };
