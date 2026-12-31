import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/v2/inner/PageHero";
import { PillLink } from "@/components/v2/inner/PillLink";
import { dateText, jobs, salaryText } from "@/data/jobs";
import { cta, seo } from "@/data/pages";
import { company } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Cache Components needs at least one param, so an empty list returns a placeholder that 404s. */
export function generateStaticParams() {
  return jobs.length ? jobs.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
}

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return jobs.find((j) => j.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = await find(params);
  return pageMetadata({
    path: `/jobs/${job.slug}/`,
    title: `${job.title} Job in ${job.city} | Sai Agencies`,
    description: job.description.slice(0, 155),
  });
}

export default function JobPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <JobDetails params={params} />
    </Suspense>
  );
}

async function JobDetails({ params }: Props) {
  const job = await find(params);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.datePosted,
    validThrough: `${job.validThrough}T23:59:59+05:30`,
    totalJobOpenings: job.posts,
    directApply: true,
    hiringOrganization: { "@type": "Organization", name: company.name, sameAs: company.siteUrl },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: job.city, addressRegion: job.state, addressCountry: "IN" },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value: { "@type": "QuantitativeValue", minValue: job.salary.min, maxValue: job.salary.max, unitText: "MONTH" },
    },
  };
  const facts = [
    ["Location", `${job.city}, ${job.state}`],
    ["Trade", job.trade],
    ["Salary range", salaryText(job)],
    ["Shift", job.shift],
    ["Number of posts", job.posts],
    ["Last date", dateText(job.validThrough)],
  ];

  return (
    <>
      <JsonLd data={[jsonLd]} />
      <PageHero
        title={`${job.title}, ${job.city}`}
        parents={[
          { label: "Job Seekers", href: seo.jobSeekers.path },
          { label: "Current Job Openings", href: seo.jobs.path },
        ]}
        crumb={{ label: job.title, href: `/jobs/${job.slug}/` }}
      />
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 sm:px-6">
        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-slate-200 bg-white p-6">
              <dt className="text-xs font-bold uppercase tracking-widest text-muted">{k}</dt>
              <dd className="mt-1 font-modern text-lg font-semibold text-brand-navy">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="my-10 max-w-3xl whitespace-pre-line text-lg leading-relaxed text-muted">{job.description}</p>
        <PillLink href={`${seo.register.path}?job=${job.slug}`}>{cta.applyNow}</PillLink>
      </div>
    </>
  );
}
