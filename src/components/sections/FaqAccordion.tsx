"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/cn";

export type FaqItem = { question: string; answer: string };

/**
 * Accordion of FAQ items — single-open behavior with framer-motion
 * height/opacity expand & collapse. Heritage Emerald keyline styling.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-secondary/15 border-y border-secondary/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-7 text-left transition-colors duration-300"
            >
              <span
                className={cn(
                  "font-headline text-xl leading-snug transition-colors duration-300 md:text-2xl",
                  isOpen ? "text-tertiary" : "text-secondary-fixed-dim group-hover:text-secondary",
                )}
              >
                {item.question}
              </span>
              <span className="flex size-9 shrink-0 items-center justify-center border border-secondary/25 text-tertiary transition-colors duration-300 group-hover:border-tertiary/60">
                {isOpen ? (
                  <Minus strokeWidth={1.25} className="size-4" />
                ) : (
                  <Plus strokeWidth={1.25} className="size-4" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-8 font-editorial text-base leading-relaxed text-secondary/75 md:text-lg">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
