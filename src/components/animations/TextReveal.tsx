"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  triggerOnLoad?: boolean;
  delay?: number;
}

export function TextReveal({
  lines,
  as: Tag = "h2",
  className,
  triggerOnLoad = false,
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const targets = container.querySelectorAll<HTMLElement>("[data-line-inner]");
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      const animationConfig: gsap.TweenVars = {
        yPercent: 105,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        delay,
        ease: "power3.out",
        clearProps: "transform,opacity",
      };

      if (!triggerOnLoad) {
        animationConfig.scrollTrigger = {
          trigger: container,
          start: "top 90%",
          once: true,
        };
      }

      gsap.from(targets, animationConfig);
    }, containerRef);

    return () => ctx.revert();
  }, [triggerOnLoad, delay]);

  return (
    <div ref={containerRef}>
      <Tag className={cn(className)}>
        {lines.map((line, index) => (
          <span key={index} className="block overflow-hidden pb-[0.06em]">
            <span data-line-inner className="block">
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
