/**
 * SINGLE SOURCE OF TRUTH for all client-specific data.
 * Every component imports from here — never hardcode business name, phone,
 * email, address, service area, hours, or stats anywhere else.
 *
 * Source: Google Stitch project "Joey's Heritage Concierge Service".
 * See ../../../extraction/site-spec.md for sourcing notes & design inconsistencies.
 */
export const siteConfig = {
  businessName: "Aether Luxe",
  wordmark: "AETHER LUXE",
  subBrand: "Joey's Concierge",
  tagline: "Arrive in an Era of Elegance",
  trade: "Luxury Limousine & Concierge Service",

  // Phone — canonical from Reserve page "Direct Contact" (see site-spec Open Questions)
  phone: "+1 (212) 555-8899",
  phoneHref: "tel:+12125558899",

  email: "luxury@aetherluxe.com",

  address: {
    street: "445 Park Avenue",
    city: "New York",
    state: "NY",
    zip: "10022",
    full: "445 Park Avenue, New York, NY 10022",
  },

  serviceArea: "Tri-State Area",
  serviceAreaExtended: "Manhattan & NYC, The Hamptons, Greenwich CT, and beyond",

  // No specific number present in the design — stated as "Licensed & Insured".
  license: "Licensed & Insured",
  insurance: "Fully Insured",
  bbb: "",

  hours: {
    weekday: "Available 24/7",
    saturday: "By Appointment Only",
  },

  stats: {
    years: "15+",
    projects: "50k+",
    satisfaction: "24h",
    rating: "5.0",
  },

  founded: "1998",

  primaryDomain: process.env.NEXT_PUBLIC_PRIMARY_DOMAIN || "https://aetherluxe.com",
  googleReviewLink: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_LINK || "#",

  nav: [
    { label: "Home", href: "/" },
    { label: "Fleet", href: "/fleet" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],

  footerServices: [
    { label: "Limousine Service", href: "/services/limousine" },
    { label: "Party Bus Rentals", href: "/services/party-bus" },
    { label: "Airport Transportation", href: "/services/airport" },
    { label: "The Fleet", href: "/fleet" },
  ],

  footerCompany: [
    { label: "Our Story", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],

  footerLegal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Global Partners", href: "#" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
