import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArrowLinkProps {
  href: string;
  children: string;
  surface?: "light" | "dark";
  external?: boolean;
  className?: string;
}

export function ArrowLink({
  href,
  children,
  surface = "light",
  external = false,
  className,
}: ArrowLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-2.5 font-sans text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors duration-200",
    surface === "dark" ? "text-offwhite hover:text-gold" : "text-forest hover:text-bronze",
    className,
  );

  const label = (
    <>
      <span className="ma-link-underline">{children}</span>
      {external ? (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      ) : (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {label}
    </Link>
  );
}
