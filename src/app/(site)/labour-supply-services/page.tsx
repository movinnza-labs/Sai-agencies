import type { Metadata } from "next";
import { ClientPage } from "@/components/v2/client/ClientPage";
import { seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.labour);

export default function LabourSupplyPage() {
  return <ClientPage page="labour" />;
}
