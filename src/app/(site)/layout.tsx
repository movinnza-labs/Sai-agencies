import { Suspense } from "react";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { SiteHeader } from "@/components/v2/SiteHeader";

/** Shared header and footer for the homepage and every inner page. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-modern-body">
      <Suspense fallback={<Header />}>
        <SiteHeader />
      </Suspense>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
