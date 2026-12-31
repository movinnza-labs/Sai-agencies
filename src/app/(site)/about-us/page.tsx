import { Flame, Handshake, HeartHandshake, MessagesSquare, Rocket, ShieldCheck, Target, Trophy } from "lucide-react";
import type { Metadata } from "next";
import { Contact } from "@/components/v2/Contact";
import { CardSection } from "@/components/v2/inner/CardSection";
import { PageHero } from "@/components/v2/inner/PageHero";
import { PillLink } from "@/components/v2/inner/PillLink";
import { SplitSection } from "@/components/v2/inner/SplitSection";
import { WhyChoose } from "@/components/v2/WhyChoose";
import { inner, seo } from "@/data/pages";
import { company, copy } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.about);

const valueIcons = [Target, Trophy, HeartHandshake, Flame, MessagesSquare, ShieldCheck];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={seo.about.h1}
        intro={inner.about.intro}
        crumb={{ label: "About Us", href: seo.about.path }}
        image={{ src: "/images/office-team.webp", alt: "Team in a planning meeting" }}
        tags={copy.hero.tags}
      />
      <SplitSection
        id="who-we-are"
        eyebrow={copy.whoWeAre.eyebrow}
        title={`${copy.whoWeAre.title}, Jalna, Maharashtra`}
        paragraphs={inner.about.paragraphs}
        image={{ src: "/images/factory-worker.webp", alt: "Factory employee on the production floor" }}
        years
        quote={copy.whoWeAre.pullQuote}
      >
        <div className="mt-10">
          <PillLink href="/contact-us/">{copy.contact.button}</PillLink>
        </div>
      </SplitSection>
      <CardSection id="our-value" eyebrow={copy.values.title} title={copy.values.vision} cards={inner.about.values.map((v, i) => ({ ...v, icon: valueIcons[i] }))} tone="dark" />
      <CardSection
        id="mission"
        title={`${copy.values.mission} & ${copy.values.motto}`}
        cards={[
          { title: copy.values.mission, text: company.mission, icon: Rocket },
          { title: copy.values.motto, text: company.motto, icon: Handshake },
        ]}
        columns={2}
      />
      <SplitSection
        id="team"
        title={copy.connecting.title}
        paragraphs={[inner.about.team, inner.about.career]}
        image={{ src: "/images/job-interview.webp", alt: "Recruiter interviewing a job candidate" }}
        inset={{ src: "/images/site-supervisor.webp", alt: "Site supervisor in a hard hat holding a clipboard" }}
        flip
        tinted
      />
      <WhyChoose />
      <Contact />
    </>
  );
}
