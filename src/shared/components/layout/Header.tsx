"use client";

import { Icon } from "@/shared/components/ui/Icon";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

import { Button } from "@/shared/components/ui/Button";
import { contactCta, mainNav } from "@/shared/config/navigation";
import { siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const mobileMenu =
    mounted &&
    createPortal(
      <div
        className={cn(
          "fixed inset-0 z-60 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <button
          type="button"
          aria-label="Close menu"
          className={cn(
            "absolute inset-0 bg-zinc-900/35 backdrop-blur-[2px] transition-opacity duration-300 ease-out",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />

        <nav
          id={menuId}
          aria-label="Mobile"
          className={cn(
            "absolute inset-y-0 right-0 flex w-[min(100%,20.5rem)] flex-col bg-white shadow-[-20px_0_50px_-24px_rgba(24,24,27,0.35)] transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-16 items-center justify-between border-b border-zinc-100 px-5">
            <span className="font-display text-small font-semibold text-zinc-800">
              Menu
            </span>
            <button
              type="button"
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100"
              onClick={() => setOpen(false)}
            >
              <Icon icon="lucide:x" width={20} height={20} aria-hidden />
            </button>
          </div>

          <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-4">
            {mainNav.map((item, index) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li
                  key={item.href}
                  style={{
                    transitionDelay: open ? `${90 + index * 45}ms` : "0ms",
                  }}
                  className={cn(
                    "transition-all duration-300 ease-out",
                    open
                      ? "translate-x-0 opacity-100"
                      : "translate-x-4 opacity-0",
                  )}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3.5 text-body transition-colors",
                      isActive
                        ? "bg-zinc-100 font-medium text-zinc-800"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800",
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    <Icon
                      icon="lucide:arrow-up-right"
                      width={18}
                      height={18}
                      className="opacity-40"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className={cn(
              "border-t border-zinc-100 px-5 py-5 transition-all duration-300 ease-out",
              open
                ? "translate-x-0 opacity-100 delay-200"
                : "translate-x-4 opacity-0 delay-0",
            )}
          >
            <Button
              href={contactCta.href}
              icon={contactCta.icon}
              fullWidth
              className="min-w-0"
              onClick={() => setOpen(false)}
            >
              {contactCta.label}
            </Button>
          </div>
        </nav>
      </div>,
      document.body,
    );

  return (
    <>
      <header
        dir="ltr"
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md"
      >
        <div className="relative mx-auto flex h-16 w-full max-w-content items-center justify-between gap-4 px-5 md:h-18 md:px-8 container">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-80"
          >
            <Image
              src="/images/logo.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
              priority
            />
            <span className="font-display text-body font-semibold tracking-tight text-zinc-800">
              {siteConfig.name}
            </span>
          </Link>

          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex"
            aria-label="Primary"
          >
            {mainNav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-small md:text-[18px] font-normal transition-colors duration-200",
                    isActive
                      ? "text-zinc-800"
                      : "text-zinc-500 hover:text-zinc-800",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href={contactCta.href}
              size="sm"
              icon={contactCta.icon}
              className="hidden min-w-0 px-5 lg:inline-flex"
            >
              {contactCta.label}
            </Button>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-800 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-800/30 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="relative block h-4 w-5" aria-hidden>
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out",
                    open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rounded-full bg-current transition-all duration-300 ease-out",
                    open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out",
                    open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileMenu}
    </>
  );
}
