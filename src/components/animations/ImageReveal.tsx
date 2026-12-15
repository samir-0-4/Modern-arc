"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  triggerOnLoad?: boolean;
  delay?: number;
}

export function ImageReveal({
  children,
  className,
  triggerOnLoad = false,
  delay = 0,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const vars: gsap.TweenVars = {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.85,
        delay,
        ease: "power3.inOut",
        clearProps: "clipPath",
      };

      if (!triggerOnLoad) {
        vars.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }

      gsap.from(el, vars);
    }, ref);

    return () => ctx.revert();
  }, [triggerOnLoad, delay]);

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
