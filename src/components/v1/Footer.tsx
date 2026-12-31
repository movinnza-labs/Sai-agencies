import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { socialIcons } from "@/components/shared/icons";
import { company, copy, CURRENT_YEAR, navLinks, services } from "@/data/site";

export function Footer() {
  const year = CURRENT_YEAR;
  return (
    <footer className="bg-brand-navy-950 text-white/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="#top" className="inline-block rounded-lg bg-white px-4 py-3" aria-label="Sai Agencies – back to top">
            <Image
              src="/brand/sai-agencies-logo-horizontal.png"
              alt="Sai Agencies logo"
              width={1436}
              height={420}
              className="h-11 w-auto"
              sizes="180px"
            />
          </Link>
          <p className="mt-6 leading-relaxed">
            {company.descriptor}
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
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-red-600"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <h2 className="font-display text-base font-bold text-white">Company</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {navLinks.map((l) => (
              <li key={l.label}>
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

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="font-display text-base font-bold text-white">Services</h2>
          <ul className="mt-5 space-y-3 text-[15px]">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={s.href} className="transition hover:text-brand-cyan">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-3 space-y-3 text-[15px]">
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-display text-base font-bold text-white">{copy.contact.button}</h2>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-cyan" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {company.address.line1}, {company.address.line2}, {company.address.city} – {company.address.postalCode} (
                {company.address.region})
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
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm sm:flex-row sm:px-6">
          <p>Copyright © {year} Sai Agencies, All rights reserved.</p>
          <Link href="/privacy-policy/" className="transition hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
