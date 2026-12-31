import type { MetadataRoute } from "next";
import { jobs } from "@/data/jobs";
import { seo } from "@/data/pages";
import { company } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...Object.values(seo).map((p) => p.path as string), ...jobs.map((j) => `/jobs/${j.slug}/`)];
  return paths.map((path) => ({ url: `${company.siteUrl}${path}` }));
}
