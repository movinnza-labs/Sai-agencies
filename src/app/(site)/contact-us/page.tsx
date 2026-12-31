import { Building2, UserRound } from "lucide-react";
import type { Metadata } from "next";
import { Contact } from "@/components/v2/Contact";
import { CardSection } from "@/components/v2/inner/CardSection";
import { OfficeMap } from "@/components/v2/inner/OfficeMap";
import { PageHero } from "@/components/v2/inner/PageHero";
import { cta, inner, seo } from "@/data/pages";
import { copy } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.contact);

export default function ContactPage() {
  return (
    <>
      <PageHero title={seo.contact.h1} intro={inner.contact.intro} crumb={{ label: "Contact Us", href: seo.contact.path }} image={{ src: "/images/office-team.webp", alt: "Team in a planning meeting" }} action={{ label: cta.quote.title, href: "#contact" }} />
      <CardSection
        id="enquiry-type"
        eyebrow={copy.contact.eyebrow}
        title={copy.contact.title}
        columns={2}
        cards={[
          { icon: Building2, image: "/images/engineering-team.webp", title: inner.contact.hire, text: seo.manpower.description, href: "#contact", linkLabel: cta.quote.title },
          { icon: UserRound, image: "/images/factory-worker.webp", title: inner.contact.job, text: seo.jobSeekers.description, href: seo.jobContact.path, linkLabel: "Contact Us About Jobs" },
        ]}
      />
      <Contact
        eyebrow={inner.contact.hire}
        title={cta.quote.title}
        formTitle={inner.contact.formTitle}
        subject={cta.quote.subject}
      />
      <OfficeMap />
    </>
  );
}
