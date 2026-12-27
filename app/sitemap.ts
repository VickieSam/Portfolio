import type { MetadataRoute } from "next";
import { getHse, getProjects, siteUrl } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", ...getProjects().map((p) => `/projects/${p.slug}`), "/project-administration", "/project-administration/oil-gas-simulation", "/hse", ...getHse().map((d) => `/hse/${d.slug}`), "/expertise", "/experience", "/certifications", "/about", "/cv", "/contact"].map((p) => ({ url: siteUrl + p }));
}
