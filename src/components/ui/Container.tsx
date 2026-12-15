import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "article";
}

export function Container({ children, className, as: Tag = "div" }: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-[var(--container-max)] px-[var(--gutter-x)]", className)}
    >
      {children}
    </Tag>
  );
}
