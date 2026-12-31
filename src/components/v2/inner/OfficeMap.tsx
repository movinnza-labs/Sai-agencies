import { MapPin } from "lucide-react";
import { company } from "@/data/site";
import { PillLink } from "./PillLink";

/** Google map with the same pin as the existing Contact Us page, and an address card. */
export function OfficeMap() {
  return (
    <section aria-label={company.officeName} className="px-3 pb-20 sm:px-5 sm:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-surface">
        <iframe
          src={company.mapsEmbedUrl}
          title={`${company.officeName} – Google Maps`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[380px] w-full border-0 lg:h-[500px]"
        />
        <div className="bg-white p-7 lg:absolute lg:bottom-8 lg:left-8 lg:max-w-sm lg:rounded-3xl lg:shadow-2xl">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-red-600 text-white">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="mt-4 font-modern text-xl font-bold text-brand-navy-900">{company.officeName}</p>
          <address className="mb-6 mt-2 font-modern-body not-italic leading-relaxed text-muted">
            {company.address.line1}, {company.address.line2}, {company.address.city} – {company.address.postalCode}
          </address>
          <PillLink href={company.mapsUrl}>Get directions</PillLink>
        </div>
      </div>
    </section>
  );
}
