import { clientContent, type ClientPageKey } from "./client-pages";
import schemas from "./client-schemas.json";
import { seo } from "./pages";
import { company } from "./site";

/**
 * Structured data from the client's ten "5 Schemas" documents. client-schemas.json holds blocks 1-4 of each
 * word for word. Block 5 (FAQPage) is built from the FAQs in client-content.json, because its text must
 * always match the FAQs shown on the page.
 */
export function pageSchemas(page: ClientPageKey): object[] {
  const faqs = clientContent[page].sections.find((s) => s.faq)?.groups ?? [];
  return [
    ...schemas[page],
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${company.siteUrl}${seo[page].path}#faq`,
      mainEntity: faqs.map((q) => ({
        "@type": "Question",
        name: q.title,
        acceptedAnswer: { "@type": "Answer", text: q.blocks.flatMap((b) => (b.type === "p" ? b.text : [])).join(" ") },
      })),
    },
  ];
}

/** Business details for the pages without their own schema document. */
export const organizationSchema: object = schemas.home[0];
