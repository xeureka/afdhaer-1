import type { MetadataRoute } from "next";

const routes = ["/", "/about", "/products", "/products/edible-salt", "/products/industrial-salt", "/products/livestock-salt", "/production", "/centers", "/markets", "/export", "/invest", "/partnerships", "/leadership", "/governance", "/community", "/gallery", "/quote", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return routes.flatMap((path) => [{ url: `${siteUrl}${path}`, lastModified: new Date() }, { url: `${siteUrl}/am${path === "/" ? "" : path}`, lastModified: new Date() }, { url: `${siteUrl}/so${path === "/" ? "" : path}`, lastModified: new Date() }]);
}
