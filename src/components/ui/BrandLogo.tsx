import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
}

/**
 * Interim geometric structural arc monogram + wordmark.
 * Replace with official client logo asset once delivered (see CLIENT-ASSETS.md).
 */
export function BrandLogo({ variant = "dark", className, href = "/" }: BrandLogoProps) {
  const isLightInk = variant === "light";
  const primaryStroke = isLightInk ? "#F5F3EE" : "#14231F";
  const accentStroke = isLightInk ? "#C39A58" : "#825E25";

  const content = (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.25"
          y="1.25"
          width="25.5"
          height="25.5"
          stroke={primaryStroke}
          strokeWidth="1.5"
        />
        <path
          d="M6 21C6 12.7157 12.7157 6 21 6"
          stroke={primaryStroke}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <path
          d="M11 21C11 15.4772 15.4772 11 21 11"
          stroke={accentStroke}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <rect x="19" y="19" width="3" height="3" fill={accentStroke} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.0625rem] font-semibold tracking-[-0.02em]",
            isLightInk ? "text-offwhite" : "text-forest",
          )}
        >
          Modern-Arc
        </span>
        <span
          className={cn(
            "mt-0.5 font-mono text-[0.5625rem] tracking-[0.14em] uppercase",
            isLightInk ? "text-steel" : "text-muted",
          )}
        >
          Industrial &amp; Workforce
        </span>
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} aria-label="Modern-Arc — Home" className="inline-flex items-center">
      {content}
    </Link>
  );
}
