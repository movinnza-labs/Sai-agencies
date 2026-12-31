import type { Metadata } from "next";
import { PageHero } from "@/components/v2/inner/PageHero";
import { privacy, seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.privacy);

const sectionId = (heading: string) => heading.toLowerCase().replace(/\s+/g, "-");

export default function PrivacyPage() {
  return (
    <>
      <PageHero title={seo.privacy.h1} crumb={{ label: "Privacy Policy", href: seo.privacy.path }} image={{ src: "/images/office-team.webp", alt: "Team in a planning meeting" }} />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 font-modern-body sm:px-6 sm:py-24 lg:grid-cols-12">
        <nav aria-label={seo.privacy.h1} className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <ul className="rounded-[1.75rem] bg-surface p-4">
            {privacy.map(
              ({ heading }) =>
                heading && (
                  <li key={heading}>
                    <a
                      href={`#${sectionId(heading)}`}
                      className="block rounded-xl border-l-4 border-transparent px-4 py-3 font-semibold text-brand-navy transition hover:border-brand-red-600 hover:bg-white"
                    >
                      {heading}
                    </a>
                  </li>
                ),
            )}
          </ul>
        </nav>
        <div className="space-y-5 text-[17px] leading-relaxed text-muted lg:col-span-8">
          {privacy.map((section, i) => (
            <section
              key={section.heading ?? i}
              id={section.heading && sectionId(section.heading)}
              className={`rounded-[1.75rem] p-7 sm:p-10 ${section.heading ? "border border-slate-200 bg-white" : "bg-brand-blue-50 text-ink"}`}
            >
              {section.heading && <h2 className="mb-5 font-modern text-2xl font-bold text-brand-navy-900 sm:text-3xl">{section.heading}</h2>}
              <div className="space-y-5">
                {section.body.map((b) =>
                  typeof b === "string" ? (
                    <p key={b}>{b}</p>
                  ) : (
                    <ul key={b[0]} className="list-disc space-y-2 pl-6 marker:text-brand-red-600">
                      {b.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
