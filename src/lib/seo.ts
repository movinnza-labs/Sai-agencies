import type { Metadata } from "next";
import { company } from "@/data/site";
import type { PageSeo } from "@/data/pages";

/** Per-page title, description, canonical and social tags. */
export function pageMetadata({ path, title, description }: Omit<PageSeo, "h1">): Metadata {
  const images = ["/opengraph-image.jpg"];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: company.name, url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
