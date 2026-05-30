import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.primaryDomain.replace(/\/$/, "");
  const routes = [
    "",
    "/fleet",
    "/services",
    "/services/limousine",
    "/services/party-bus",
    "/services/airport",
    "/about",
    "/gallery",
    "/faq",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
