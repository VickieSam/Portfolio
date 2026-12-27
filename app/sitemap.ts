import type { MetadataRoute } from "next";
import { getProjects, siteUrl } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...getProjects().map((p) => `/projects/${p.slug}`), "/project-administration", "/project-administration/oil-gas-simulation", "/expertise", "/experience", "/certifications", "/about", "/cv", "/contact"].map((p) => ({ url: siteUrl + p }));
}
