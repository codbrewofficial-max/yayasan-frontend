import type { MetadataRoute } from "next";
import {
  getSiteConfig,
  getAllProgramsMeta,
} from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
  const programs = getAllProgramsMeta();

  const staticRoutes = [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/tentang`, lastModified: new Date() },
    { url: `${baseUrl}/program`, lastModified: new Date() },
    { url: `${baseUrl}/transparansi`, lastModified: new Date() },
    { url: `${baseUrl}/kontribusi`, lastModified: new Date() },
    { url: `${baseUrl}/kontak`, lastModified: new Date() },
  ];

  // Halaman pitching otomatis hanya untuk mode demo (isPaid === false).
  if (!getSiteConfig().isPaid) {
    staticRoutes.push({
      url: `${baseUrl}/kenapa-pakai-website-ini`,
      lastModified: new Date(),
    });
  }

  const programRoutes = programs.map((p) => ({
    url: `${baseUrl}/program/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...programRoutes];
}
