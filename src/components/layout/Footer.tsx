import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-tertiary/20 bg-surface-container-lowest">
      <div className="mx-auto w-full max-w-frame px-margin-mobile py-20 md:px-margin-desktop md:py-24">
        {/* Brand + tagline */}
        <div className="mb-16 max-w-2xl">
          <div className="font-display text-4xl uppercase leading-none tracking-tighter text-secondary opacity-60 md:text-5xl">
            {siteConfig.wordmark}
          </div>
          <p className="mt-6 font-editorial text-base leading-relaxed text-secondary/70">
            The world&rsquo;s most refined transportation and lifestyle management
            service. Defined by heritage, driven by precision.
          </p>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-12 border-t border-secondary/10 pt-16 md:grid-cols-2 lg:grid-cols-3">
          {/* Services */}
          <div>
            <h3 className="mb-6 font-label text-[10px] uppercase tracking-[0.3em] text-tertiary">
              Services
            </h3>
            <ul className="space-y-4">
              {siteConfig.footerServices.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-editorial text-sm text-secondary/70 transition-colors duration-300 hover:text-tertiary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-6 font-label text-[10px] uppercase tracking-[0.3em] text-tertiary">
              Company
            </h3>
            <ul className="space-y-4">
              {siteConfig.footerCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-editorial text-sm text-secondary/70 transition-colors duration-300 hover:text-tertiary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-label text-[10px] uppercase tracking-[0.3em] text-tertiary">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-start gap-3 font-editorial text-sm text-secondary/70 transition-colors duration-300 hover:text-tertiary"
                >
                  <Phone strokeWidth={1.25} className="mt-0.5 h-4 w-4 flex-shrink-0 text-tertiary" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 font-editorial text-sm text-secondary/70 transition-colors duration-300 hover:text-tertiary"
                >
                  <Mail strokeWidth={1.25} className="mt-0.5 h-4 w-4 flex-shrink-0 text-tertiary" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 font-editorial text-sm text-secondary/70">
                <MapPin strokeWidth={1.25} className="mt-0.5 h-4 w-4 flex-shrink-0 text-tertiary" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-start gap-3 font-editorial text-sm text-secondary/70">
                <Clock strokeWidth={1.25} className="mt-0.5 h-4 w-4 flex-shrink-0 text-tertiary" />
                <span>
                  {siteConfig.hours.weekday}
                  <br />
                  {siteConfig.hours.saturday}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="deco-line my-12" />

        {/* Legal row */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {siteConfig.footerLegal.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-label text-[10px] uppercase tracking-widest text-secondary/40 transition-colors duration-300 hover:text-tertiary"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p className="font-label text-[10px] uppercase tracking-widest text-secondary/40">
            &copy; 2024 AETHER LUXE CONCIERGE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
