import { Compass, UserSearch } from "lucide-react";
import type { Metadata } from "next";
import { Contact } from "@/components/v2/Contact";
import { CardSection } from "@/components/v2/inner/CardSection";
import { PageHero } from "@/components/v2/inner/PageHero";
import { SplitSection } from "@/components/v2/inner/SplitSection";
import { ProcessGrid } from "@/components/v2/inner/ProcessGrid";
import { ServiceLines } from "@/components/v2/inner/ServiceLines";
import { ServicePageCards } from "@/components/v2/inner/ServicePageCards";
import { cta, inner, seo } from "@/data/pages";
import { copy } from "@/data/site";
import { servicePages } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.services);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title={seo.services.h1}
        intro={copy.serviceLines.text}
        crumb={{ label: "Services", href: seo.services.path }}
        image={{ src: "/images/workforce-technicians.webp", alt: "Workers in hard hats installing industrial equipment" }}
        siblings={servicePages}
        action={{ label: cta.quote.title, href: "#contact" }}
      />
      <ServicePageCards />
      <SplitSection
        id="staffing"
        eyebrow="Staffing company"
        title="Manpower outsourcing services"
        paragraphs={inner.staffing}
        image={{ src: "/images/site-supervisor.webp", alt: "Site supervisor in a hard hat holding a clipboard" }}
        flip
      />
      <SplitSection
        id="temporary-labor"
        eyebrow={inner.temporary.title}
        title="Temporary staffing services"
        paragraphs={inner.temporary.paragraphs}
        points={inner.temporary.points}
        image={{ src: "/images/factory-floor.webp", alt: "Team at work on a factory floor" }}
        inset={{ src: "/images/textile-worker.webp", alt: "Factory worker operating a machine" }}
      />
      <ServiceLines image={{ src: "/images/factory-worker.webp", alt: "Factory employee on the production floor" }} />
      <ProcessGrid />
      <CardSection id="recruitment-capability" title={inner.capability.title} cards={[{ ...inner.capability.items[0], icon: Compass }, { ...inner.capability.items[1], icon: UserSearch }]} columns={2} tone="dark" />
      <div className="h-20 sm:h-28" />
      <Contact formTitle={cta.quote.title} subject={cta.quote.subject} />
    </>
  );
}
