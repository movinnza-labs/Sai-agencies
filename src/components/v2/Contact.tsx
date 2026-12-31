import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/shared/EnquiryForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { Reveal } from "@/components/shared/Reveal";
import { company, copy, primaryPhone } from "@/data/site";

type Props = {
  eyebrow?: string;
  title?: string;
  text?: React.ReactNode;
  formTitle?: string;
  formText?: string | null;
  /** Email subject, so enquiries can be told apart in the inbox. */
  subject?: string;
  /** Replaces the phone buttons in the banner. */
  actions?: React.ReactNode;
  /** Replaces the enquiry form. */
  form?: React.ReactNode;
};

/** Closing section of every page: call-to-action banner, enquiry form and office details. */
export function Contact({
  eyebrow = copy.contact.eyebrow,
  title = copy.contact.title,
  text = copy.contact.text,
  formTitle = copy.contact.formTitle,
  formText = copy.contact.formText,
  subject,
  actions,
  form,
}: Props) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="pb-24 sm:pb-32">
      {/* Creative CTA banner */}
      <div className="px-3 sm:px-5">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-blue via-brand-blue-700 to-brand-navy px-6 pb-48 pt-16 text-white sm:px-12 lg:pb-56">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[50px] border-white/10" aria-hidden="true" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-brand-cyan/30 blur-3xl" aria-hidden="true" />
          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              {eyebrow && <p className="font-modern-body text-sm font-bold uppercase tracking-[0.18em] text-brand-cyan">{eyebrow}</p>}
              <h2 id="contact-heading" className="mt-4 font-modern text-4xl font-bold leading-[1.05] tracking-[-0.02em] sm:text-6xl">
                {title}
              </h2>
              <div className="mt-5 font-modern-body text-lg text-white/80">{text}</div>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              {actions ?? company.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="group flex items-center gap-3 rounded-full bg-white/10 py-2 pl-2 pr-6 font-modern-body font-semibold backdrop-blur transition hover:bg-white hover:text-brand-navy"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-red-600 text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {p.label}
                </a>
              ))}
              <WhatsAppButton className="bg-white/10 text-white backdrop-blur hover:bg-white hover:text-brand-navy" />
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-36 max-w-6xl px-5 sm:px-6 lg:-mt-44">
        <Reveal className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_100px_-30px_rgba(0,44,73,0.45)] lg:grid-cols-3">
          <div id="form" className="p-7 sm:p-12 lg:col-span-2">
            {formTitle && <h3 className={`font-modern text-2xl font-bold text-brand-navy-900 ${formText ? "" : "mb-8"}`}>{formTitle}</h3>}
            {formText && <p className="mb-8 mt-2 font-modern-body text-muted">{formText}</p>}
            {form ?? <EnquiryForm variant="modern" subject={subject} />}
          </div>
          <aside className="flex flex-col justify-between gap-10 bg-surface p-7 sm:p-10" aria-label="Contact details">
            <div className="space-y-7">
              <div>
                <p className="font-modern-body text-xs font-bold uppercase tracking-widest text-muted">{copy.contact.callUs}</p>
                <a href={`tel:${primaryPhone.tel}`} className="mt-1 block font-modern text-xl font-semibold text-brand-navy hover:text-brand-blue">
                  {primaryPhone.label}
                </a>
              </div>
              <div>
                <p className="font-modern-body text-xs font-bold uppercase tracking-widest text-muted">{copy.contact.emailUs}</p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1 flex items-center gap-2 break-all font-modern-body font-semibold text-brand-navy hover:text-brand-blue"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {company.email}
                </a>
              </div>
              <div>
                <p className="font-modern-body text-xs font-bold uppercase tracking-widest text-muted">{company.officeName}</p>
                <address className="mt-1 font-modern-body not-italic leading-relaxed text-ink">
                  {company.address.line1}, {company.address.line2}, {company.address.city} – {company.address.postalCode},{" "}
                  {company.address.region}
                </address>
              </div>
              <div>
                <p className="font-modern-body text-xs font-bold uppercase tracking-widest text-muted">{copy.needHelp}</p>
                <p className="mt-1 font-modern-body text-ink">{company.hours}</p>
              </div>
            </div>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-modern-body font-semibold text-brand-blue"
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" aria-hidden="true" />
            </a>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
