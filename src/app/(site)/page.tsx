import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/JsonLd";
import { ClientSections } from "@/components/v2/client/ClientSections";
import { Blocks } from "@/components/v2/client/Rich";
import { Hero } from "@/components/v2/Hero";
import { PillLink } from "@/components/v2/inner/PillLink";
import { ServicePageCards } from "@/components/v2/inner/ServicePageCards";
import { clientContent } from "@/data/client-pages";
import { registerHref } from "@/data/navigation";
import { seo } from "@/data/pages";
import { pageSchemas } from "@/data/schemas";
import { copy } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.home);

/** Homepage: the approved Version 2 design with the client's supplied text. */
export default function HomePage() {
  const { title, intro, hero } = clientContent.home;
  return (
    <>
      <JsonLd data={pageSchemas("home")} />
      <Hero title={title} intro={intro}>
        <Blocks blocks={hero} />
        <div className="mt-4">
          <PillLink href={registerHref}>{copy.hero.registerApply}</PillLink>
        </div>
      </Hero>
      <ClientSections page="home">
        <ServicePageCards />
      </ClientSections>
    </>
  );
}
