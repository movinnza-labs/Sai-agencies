import type { Metadata } from "next";
import { About } from "@/components/v1/About";
import { Contact } from "@/components/v1/Contact";
import { Coverage } from "@/components/v1/Coverage";
import { Footer } from "@/components/v1/Footer";
import { Header } from "@/components/v1/Header";
import { Hero } from "@/components/v1/Hero";
import { Highlights } from "@/components/v1/Highlights";
import { Industries } from "@/components/v1/Industries";
import { Process } from "@/components/v1/Process";
import { Services } from "@/components/v1/Services";
import { Testimonials } from "@/components/v1/Testimonials";
import { WhyChoose } from "@/components/v1/WhyChoose";

export const metadata: Metadata = {
  // Archived concept: never index, even after launch.
  robots: { index: false, follow: false },
  title: { absolute: "Manpower Agency in Jalna, Maharashtra | Sai Agencies" },
};

/** Homepage concept 1 – Corporate & Professional. */
export default function VersionOnePage() {
  return (
    <div className="font-sans">
      <Header />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Services />
        <WhyChoose />
        <Industries />
        <Process />
        <Coverage />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
