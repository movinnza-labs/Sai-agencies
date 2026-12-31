import type { Metadata } from "next";
import { ClientPage } from "@/components/v2/client/ClientPage";
import { JobList } from "@/components/v2/inner/JobList";
import { RegisterForm } from "@/components/v2/inner/RegisterForm";
import { jobs } from "@/data/jobs";
import { seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.jobs);

export default function JobsPage() {
  return (
    <ClientPage page="jobs" form={<RegisterForm short />}>
      {/* Vacancies appear here once they are added to jobs.ts. */}
      {jobs.length > 0 && (
        <section aria-label="Jobs in Jalna" className="pt-16 sm:pt-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <JobList jobs={jobs} />
          </div>
        </section>
      )}
    </ClientPage>
  );
}
