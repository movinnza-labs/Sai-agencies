import type { Metadata } from "next";
import { Footer } from "@/components/v2/Footer";
import { Header } from "@/components/v2/Header";
import { PillLink } from "@/components/v2/inner/PillLink";

export const metadata: Metadata = { title: { absolute: "Page not found | Sai Agencies" } };

export default function NotFound() {
  return (
    <div className="font-modern-body">
      <Header />
      <main id="top" className="grid min-h-[80vh] place-items-center bg-gradient-to-b from-brand-blue-50/70 to-white px-5 pb-20 pt-40 text-center">
        <div>
          <p className="font-modern text-8xl font-bold text-brand-blue/20">404</p>
          <h1 className="mb-8 mt-4 font-modern text-4xl font-bold text-brand-navy-900">Page not found</h1>
          <PillLink href="/">Home</PillLink>
        </div>
      </main>
      <Footer />
    </div>
  );
}
