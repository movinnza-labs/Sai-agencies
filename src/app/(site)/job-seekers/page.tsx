import type { Metadata } from "next";
import { ClientPage } from "@/components/v2/client/ClientPage";
import { RegisterForm } from "@/components/v2/inner/RegisterForm";
import { seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.jobSeekers);

export default function JobSeekersPage() {
  return <ClientPage page="jobSeekers" form={<RegisterForm short />} />;
}
