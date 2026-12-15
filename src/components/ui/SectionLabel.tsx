import { cn } from "@/lib/utils";

interface SectionLabelProps {
  label: string;
  surface?: "light" | "dark";
  className?: string;
}

export function SectionLabel({ label, surface = "light", className }: SectionLabelProps) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn("h-px w-6", surface === "dark" ? "bg-gold" : "bg-bronze")}
      />
      <span
        className={cn("type-label uppercase", surface === "dark" ? "text-gold" : "text-bronze")}
      >
        {label}
      </span>
    </div>
  );
}
