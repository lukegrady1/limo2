"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] flex flex-col bg-primary-container lg:hidden"
        >
          {/* Top bar with wordmark + close */}
          <div className="flex items-center justify-between border-b border-secondary/10 px-margin-mobile py-5">
            <div className="flex flex-col">
              <span className="font-display text-xl uppercase leading-none tracking-tighter text-secondary">
                {siteConfig.wordmark}
              </span>
              <span className="mt-1 text-[8px] uppercase tracking-[0.4em] text-tertiary">
                {siteConfig.subBrand}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="text-secondary transition-colors duration-300 hover:text-tertiary"
            >
              <X strokeWidth={1.25} className="h-7 w-7" />
            </button>
          </div>

          {/* Nav links */}
          <motion.nav
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
            }}
            className="flex flex-1 flex-col justify-center gap-2 px-margin-mobile"
          >
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "block py-2 font-headline text-4xl leading-tight transition-colors duration-300",
                      active
                        ? "italic text-tertiary"
                        : "text-secondary hover:text-tertiary",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </motion.nav>

          {/* Footer actions */}
          <div className="flex flex-col gap-6 border-t border-secondary/10 px-margin-mobile py-8">
            <Button
              href="/contact"
              variant="secondary"
              size="lg"
              className="w-full"
            >
              Book Now
            </Button>
            <a
              href={siteConfig.phoneHref}
              className="text-center font-label text-xs uppercase tracking-[0.2em] text-secondary/60 transition-colors duration-300 hover:text-tertiary"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
