import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { socialIcons } from "@/components/shared/icons";
import { jobSeekerPages, servicePages } from "@/data/navigation";
import { company, copy, CURRENT_YEAR } from "@/data/site";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact Us", href: "/contact-us/" },
];
const serviceLinks = [{ label: "Our Services", href: "/services/" }, ...servicePages];

export function Footer() {
  const year = CURRENT_YEAR;
  return (
    <footer className="bg-brand-navy-950 font-modern-body text-white/70">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-center">
          <Link href="/" className="inline-block self-start rounded-2xl bg-white px-4 py-3" aria-label="Sai Agencies – Home">
            <Image
              src="/brand/sai-agencies-logo-horizontal.png"
              alt="Sai Agencies logo"
              width={1436}
              height={420}
              className="h-11 w-auto"
              sizes="180px"
            />
          </Link>
          <p className="max-w-lg font-modern text-2xl font-semibold leading-snug text-white">
            {company.tagline}
          </p>
        </div>

        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.1fr_0.8fr_1.2fr_1fr_1.4fr]">
          <div>
            <h2 className="font-modern text-sm font-semibold uppercase tracking-widest text-white">{copy.whoWeAre.eyebrow}</h2>
            <p className="mt-5 leading-relaxed">
              {copy.hero.text} {copy.hero.headOffice}
            </p>
            <div className="mt-6 flex gap-3">
              {company.social.map((s) => {
                const Icon = socialIcons[s.name];
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Sai Agencies on ${s.name}`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition hover:border-brand-cyan hover:bg-brand-cyan hover:text-brand-navy-950"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Quick links">
            <h2 className="font-modern text-sm font-semibold uppercase tracking-widest text-white">Company</h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-brand-cyan">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={company.applicationForm} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand-cyan">
                  {copy.hero.downloadForm}
                </a>
              </li>
              <li>
                <Link href="/privacy-policy/" className="transition hover:text-brand-cyan">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="font-modern text-sm font-semibold uppercase tracking-widest text-white">Services</h2>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-brand-cyan">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Job Seekers">
            <h2 className="font-modern text-sm font-semibold uppercase tracking-widest text-white">Job Seekers</h2>
            <ul className="mt-5 space-y-3">
              {jobSeekerPages.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-brand-cyan">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-modern text-sm font-semibold uppercase tracking-widest text-white">{copy.contact.button}</h2>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-cyan" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {company.address.line1}, {company.address.line2}, {company.address.city} – {company.address.postalCode}
                </address>
              </li>
              {company.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="flex gap-3 transition hover:text-white">
                    <Phone className="h-5 w-5 shrink-0 text-brand-cyan" aria-hidden="true" /> {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${company.email}`} className="flex gap-3 break-all transition hover:text-white">
                  <Mail className="h-5 w-5 shrink-0 text-brand-cyan" aria-hidden="true" /> {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm sm:flex-row sm:px-6">
          <p>Copyright © {year} Sai Agencies, All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy/" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link
              href="#top"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-red-600"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
