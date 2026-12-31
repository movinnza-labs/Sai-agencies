import type { Metadata } from "next";
import { Contact } from "@/components/v2/Contact";
import { GalleryGrid } from "@/components/v2/inner/GalleryGrid";
import { PageHero } from "@/components/v2/inner/PageHero";
import { galleryImages, inner, seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.gallery);

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title={seo.gallery.h1}
        intro={inner.gallery.intro}
        parents={[{ label: "About Us", href: seo.about.path }]}
        crumb={{ label: "Gallery", href: seo.gallery.path }}
        image={{ src: "/images/engineering-team.webp", alt: "Technical workers in safety helmets at a work site" }}
      />
      <section aria-label={seo.gallery.h1} className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
      <Contact />
    </>
  );
}
