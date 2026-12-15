import { cn } from "@/lib/utils";

interface DividerProps {
  surface?: "light" | "dark";
  className?: string;
}

export function Divider({ surface = "light", className }: DividerProps) {
  return (
    <hr
      className={cn(
        "border-0 border-t",
        surface === "dark" ? "border-border-dark" : "border-border",
        className,
      )}
    />
  );
}
