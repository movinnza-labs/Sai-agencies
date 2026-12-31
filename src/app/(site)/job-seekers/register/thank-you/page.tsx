import type { Metadata } from "next";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { PageHero } from "@/components/v2/inner/PageHero";
import { PillLink } from "@/components/v2/inner/PillLink";
import { seo } from "@/data/pages";

export const metadata: Metadata = {
  title: { absolute: "Thank You | Sai Agencies" },
  alternates: { canonical: "/job-seekers/register/thank-you/" },
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      {/* Registrations go through the visitor's email app until a form backend is connected. */}
      <PageHero
        title="Thank You"
        intro="Your email app has opened with your details. Attach your CV if you have one (optional), then press send there."
        parents={[
          { label: "Job Seekers", href: seo.jobSeekers.path },
          { label: "Register for Jobs", href: seo.register.path },
        ]}
        crumb={{ label: "Thank You", href: "/job-seekers/register/thank-you/" }}
      />
      <div className="mx-auto flex max-w-7xl flex-wrap gap-4 px-5 pb-28 pt-16 sm:px-6">
        <PillLink href={seo.jobs.path}>Current Job Openings</PillLink>
        <WhatsAppButton className="border-2 border-brand-navy text-brand-navy" />
      </div>
    </>
  );
}
