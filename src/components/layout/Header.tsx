"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Slightly more opaque background once scrolled past 100px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Split the six nav items 3 / 3 around the centered logo.
  const leftNav = siteConfig.nav.slice(0, 3);
  const rightNav = siteConfig.nav.slice(3, 6);

  const navLink = (item: (typeof siteConfig.nav)[number]) => {
    const active = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          "font-label text-xs uppercase tracking-widest transition-colors duration-300",
          active
            ? "border-b border-tertiary pb-1 text-tertiary"
            : "text-secondary hover:text-tertiary",
        )}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full border-b border-secondary/20 backdrop-blur-md transition-colors duration-300",
          scrolled ? "bg-background/95" : "bg-background/90",
        )}
      >
        {/* Utility bar */}
        <div className="hidden items-center justify-between border-b border-secondary/10 px-margin-desktop py-2 md:flex">
          <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-secondary/60">
            EST {siteConfig.founded} &bull; {siteConfig.serviceArea.toUpperCase()}
          </span>
          <a
            href={siteConfig.phoneHref}
            className="font-editorial text-[10px] uppercase tracking-[0.2em] text-secondary/60 transition-colors duration-300 hover:text-tertiary"
          >
            CALL {siteConfig.phone}
          </a>
        </div>

        {/* Main nav */}
        <nav className="relative flex h-20 items-center justify-between px-margin-mobile py-4 md:px-margin-desktop">
          {/* Left nav (desktop) */}
          <div className="hidden flex-1 items-center gap-8 lg:flex">
            {leftNav.map(navLink)}
          </div>

          {/* Centered logo — absolutely centered below lg, in-flow on lg+ */}
          <Link
            href="/"
            className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center lg:static lg:left-auto lg:translate-x-0"
            aria-label={siteConfig.wordmark}
          >
            <span className="font-display text-2xl uppercase leading-none tracking-tighter text-secondary md:text-3xl">
              {siteConfig.wordmark}
            </span>
            <span className="mt-1 text-[8px] uppercase tracking-[0.4em] text-tertiary">
              {siteConfig.subBrand}
            </span>
          </Link>

          {/* Right nav + CTA (desktop) */}
          <div className="hidden flex-1 items-center justify-end gap-8 lg:flex">
            {rightNav.map(navLink)}
            <Button href="/contact" variant="secondary" size="sm">
              Book Now
            </Button>
          </div>

          {/* Mobile hamburger — pushed right; logo stays centered */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="ml-auto text-secondary transition-colors duration-300 hover:text-tertiary lg:hidden"
          >
            <Menu strokeWidth={1.25} className="h-7 w-7" />
          </button>
        </nav>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
