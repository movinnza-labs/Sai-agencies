import type { Metadata } from "next";
import { ClientPage } from "@/components/v2/client/ClientPage";
import { OfficeMap } from "@/components/v2/inner/OfficeMap";
import { seo } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.manpower);

export default function ManpowerSupplyPage() {
  return (
    <>
      <ClientPage page="manpower" />
      <OfficeMap />
    </>
  );
}
