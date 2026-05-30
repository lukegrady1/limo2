"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** distance to rise from, in px */
  y?: number;
  as?: "div" | "section" | "article" | "li" | "span";
};

/** Slow fade-and-rise reveal (400ms) — content emerges from the deep canvas. */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
}: FadeInProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
