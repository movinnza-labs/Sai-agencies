import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { Reveal } from "@/components/shared/Reveal";
import { company, copy } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,44,73,0.35)] lg:grid-cols-5">
          <Reveal from="left" className="relative overflow-hidden bg-brand-navy p-8 text-white sm:p-12 lg:col-span-2">
            <div
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full border-[40px] border-white/5"
              aria-hidden="true"
            />
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-cyan">{copy.contact.eyebrow}</p>
            <h2 id="contact-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              {copy.contact.title}
            </h2>
            <p className="mt-4 leading-relaxed text-white/75">
              {copy.contact.text}
            </p>

            <ul className="mt-10 space-y-6">
              {company.phones.map((p, i) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="group flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white/10 transition group-hover:bg-brand-red-600">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-white/60">{`Phone ${i + 1}`}</span>
                      <span className="block text-lg font-bold">{p.label}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`} className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white/10 transition group-hover:bg-brand-red-600">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-white/60">{copy.contact.emailUs}</span>
                    <span className="block break-all font-semibold">{company.email}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white/10">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[15px] leading-relaxed text-white/85">
                  {company.address.line1}, {company.address.line2}, {company.address.city} – {company.address.postalCode} ({company.address.region})
                </span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white/10">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[15px] text-white/85">{company.hours}</span>
              </li>
            </ul>
          </Reveal>

          <div className="bg-white p-8 sm:p-12 lg:col-span-3">
            <h3 className="font-display text-2xl font-bold text-brand-navy">{copy.contact.formTitle}</h3>
            <p className="mb-8 mt-2 text-muted">{copy.contact.formText}</p>
            <EnquiryForm variant="corporate" />
          </div>
        </div>
      </div>
    </section>
  );
}
