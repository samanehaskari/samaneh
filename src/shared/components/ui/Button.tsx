"use client";

import { Icon } from "@/shared/components/ui/Icon";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

import { cn } from "@/shared/lib/cn";

type ButtonVariant = "solid" | "outline";
type ButtonSize = "sm" | "md" | "lg";
type IconPosition = "start" | "end";

type SharedButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  iconPosition?: IconPosition;
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedButtonProps> & {
    href?: undefined;
  };

type ButtonAsLink = SharedButtonProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof SharedButtonProps | "href"
  > & {
    href: string;
    disabled?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  solid: "btn-solid border bg-zinc-800 text-white focus-visible:ring-zinc-800/40",
  outline:
    "border border-black/30 bg-white text-zinc-800 focus-visible:ring-zinc-800/20",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 min-w-32 px-5 text-small",
  md: "h-12 min-w-44 px-6 text-small",
  lg: "h-14 min-w-52 px-8 text-body",
};

const iconSizeStyles: Record<ButtonSize, number> = {
  sm: 18,
  md: 20,
  lg: 22,
};

const displayClasses = new Set([
  "block",
  "contents",
  "flex",
  "flow-root",
  "grid",
  "hidden",
  "inline",
  "inline-block",
  "inline-flex",
  "inline-grid",
  "inline-table",
  "list-item",
  "table",
  "table-caption",
  "table-cell",
  "table-column",
  "table-column-group",
  "table-footer-group",
  "table-header-group",
  "table-row",
  "table-row-group",
]);

function getDisplayClassKey(className: string) {
  const parts = className.split(":");
  const utility = parts[parts.length - 1].replace(/^!/, "");

  if (!displayClasses.has(utility)) return null;

  return parts.slice(0, -1).join(":");
}

function mergeDisplayClasses(className: string) {
  const classes = className.split(/\s+/).filter(Boolean);
  const displayIndexes = new Map<string, number>();
  const merged: string[] = [];

  for (const className of classes) {
    const displayKey = getDisplayClassKey(className);

    if (displayKey !== null) {
      const previousIndex = displayIndexes.get(displayKey);

      if (previousIndex !== undefined) {
        merged[previousIndex] = "";
      }

      displayIndexes.set(displayKey, merged.length);
    }

    merged.push(className);
  }

  return merged.filter(Boolean).join(" ");
}

function buttonClassName({
  variant,
  size,
  fullWidth,
  className,
}: {
  variant: ButtonVariant;
  size: ButtonSize;
  fullWidth: boolean;
  className?: string;
}) {
  return mergeDisplayClasses(
    cn(
      "relative inline-flex isolate items-center justify-center overflow-hidden rounded-full border font-sans font-light tracking-wide",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      variant === "outline" && "font-normal",
      variantStyles[variant],
      sizeStyles[size],
      fullWidth && "w-full min-w-0",
      className,
    ),
  );
}

function ButtonContent({
  icon,
  iconPosition,
  loading,
  size,
  children,
}: {
  icon?: string;
  iconPosition: IconPosition;
  loading: boolean;
  size: ButtonSize;
  children: ReactNode;
}) {
  const resolvedIcon = loading ? "svg-spinners:ring-resize" : icon;

  return (
    <>
      {resolvedIcon && iconPosition === "start" ? (
        <Icon
          icon={resolvedIcon}
          width={iconSizeStyles[size]}
          height={iconSizeStyles[size]}
          aria-hidden
        />
      ) : null}

      <span>{children}</span>

      {resolvedIcon && iconPosition === "end" ? (
        <Icon
          icon={resolvedIcon}
          width={iconSizeStyles[size]}
          height={iconSizeStyles[size]}
          aria-hidden
        />
      ) : null}
    </>
  );
}

function useCircleHover() {
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(0);
  const [active, setActive] = useState(false);
  const [filled, setFilled] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fillTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterRaf = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
      if (fillTimer.current) clearTimeout(fillTimer.current);
      if (enterRaf.current) cancelAnimationFrame(enterRaf.current);
    };
  }, []);

  const onPointerEnter = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (leaveTimer.current) {
        clearTimeout(leaveTimer.current);
        leaveTimer.current = null;
      }
      if (fillTimer.current) {
        clearTimeout(fillTimer.current);
        fillTimer.current = null;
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
        24;

      setLeaving(false);
      setFilled(false);
      setActive(false);
      setOrigin({ x, y });
      setSize(Math.ceil(diameter));

      enterRaf.current = requestAnimationFrame(() => {
        enterRaf.current = requestAnimationFrame(() => {
          setActive(true);
          /* Wait until the circle has covered the pill, then lighten border/underlay */
          fillTimer.current = setTimeout(() => {
            setFilled(true);
            fillTimer.current = null;
          }, 520);
          enterRaf.current = null;
        });
      });
    },
    [],
  );

  const onPointerLeave = useCallback(() => {
    if (enterRaf.current) {
      cancelAnimationFrame(enterRaf.current);
      enterRaf.current = null;
    }
    if (fillTimer.current) {
      clearTimeout(fillTimer.current);
      fillTimer.current = null;
    }
    setFilled(false);
    setLeaving(true);
    setActive(false);
    leaveTimer.current = setTimeout(() => {
      setLeaving(false);
      leaveTimer.current = null;
    }, 650);
  }, []);

  return { origin, size, active, filled, leaving, onPointerEnter, onPointerLeave };
}

function CircleFill({
  variant,
  origin,
  size,
  active,
  leaving,
}: {
  variant: ButtonVariant;
  origin: { x: number; y: number };
  size: number;
  active: boolean;
  leaving: boolean;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "btn-circle-fill",
        variant === "solid" ? "bg-white" : "bg-zinc-800",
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
  );
}

export function Button({
  variant = "solid",
  size = "md",
  icon,
  iconPosition = "end",
  loading = false,
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const {
    origin,
    size: circleSize,
    active,
    filled,
    leaving,
    onPointerEnter,
    onPointerLeave,
  } = useCircleHover();

  const classes = buttonClassName({
    variant,
    size,
    fullWidth,
    className,
  });

  const hoverAttrs =
    variant === "solid"
      ? ({
          "data-hover": active || filled ? "true" : "false",
          "data-filled": filled ? "true" : "false",
        } as const)
      : {};

  const content = (
    <>
      <CircleFill
        variant={variant}
        origin={origin}
        size={circleSize}
        active={active}
        leaving={leaving}
      />
      <span
        className={cn(
          "btn-label",
          active && (variant === "solid" ? "text-zinc-800" : "text-white"),
        )}
      >
        <ButtonContent
          icon={icon}
          iconPosition={iconPosition}
          loading={loading}
          size={size}
        >
          {children}
        </ButtonContent>
      </span>
    </>
  );

  if ("href" in props && props.href) {
    const {
      href,
      disabled,
      onPointerEnter: userEnter,
      onPointerLeave: userLeave,
      style: userStyle,
      ...rest
    } = props;

    if (disabled || loading) {
      return (
        <span
          className={cn(classes, "pointer-events-none opacity-50")}
          aria-disabled
        >
          {content}
        </span>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        style={userStyle}
        {...hoverAttrs}
        onPointerEnter={(event) => {
          onPointerEnter(event);
          userEnter?.(event);
        }}
        onPointerLeave={(event) => {
          onPointerLeave();
          userLeave?.(event);
        }}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  const buttonProps = props as Omit<ButtonAsButton, keyof SharedButtonProps>;
  const {
    type = "button",
    disabled,
    onPointerEnter: userEnter,
    onPointerLeave: userLeave,
    ...rest
  } = buttonProps;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={classes}
      {...hoverAttrs}
      onPointerEnter={(event) => {
        onPointerEnter(event);
        userEnter?.(event);
      }}
      onPointerLeave={(event) => {
        onPointerLeave();
        userLeave?.(event);
      }}
      {...rest}
    >
      {content}
    </button>
  );
}
