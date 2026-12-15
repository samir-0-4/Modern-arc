import Link from "next/link";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "dark" | "ghost-light";
type ButtonSize = "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: "right" | "up-right" | "none";
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-offwhite border border-forest hover:bg-forest-elevated hover:border-forest-elevated",
  secondary:
    "bg-transparent text-forest border border-forest/35 hover:border-forest hover:bg-forest/5",
  dark: "bg-offwhite text-forest border border-offwhite hover:bg-white",
  "ghost-light":
    "bg-transparent text-offwhite border border-offwhite/35 hover:border-gold hover:text-gold",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-[0.875rem]",
  lg: "min-h-12 px-6 py-3 text-[0.9375rem]",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", arrow = "right", className, children, ...rest } = props;

  const classes = cn(
    "group inline-flex max-w-full items-center justify-center gap-2.5 rounded-[var(--radius-button)] font-sans font-medium tracking-[-0.01em] text-center transition-[background-color,border-color,color] duration-200 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed sm:whitespace-nowrap",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  const arrowIcon =
    arrow === "right" ? (
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    ) : arrow === "up-right" ? (
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    ) : null;

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorProps } = rest as Omit<ButtonAsLink, keyof SharedProps>;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          <span>{children}</span>
          {arrowIcon}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        <span>{children}</span>
        {arrowIcon}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof SharedProps>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      <span>{children}</span>
      {arrowIcon}
    </button>
  );
}
