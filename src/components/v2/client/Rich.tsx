import { ArrowUpRight, Check, Phone } from "lucide-react";
import Link from "next/link";
import type { Block } from "@/data/client-pages";
import { registerHref } from "@/data/navigation";
import { company, primaryPhone } from "@/data/site";

/** Client text as supplied, with the [blanks] still to be filled in highlighted. */
export function Rich({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <mark key={i} className="box-decoration-clone rounded bg-amber-200 px-1 text-brand-navy-950">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

function ctaHref(label: string) {
  if (label.includes(primaryPhone.label)) return `tel:${primaryPhone.tel}`;
  if (/whatsapp/i.test(label) && company.whatsapp) return `https://wa.me/${company.whatsapp}`;
  if (/sign up here/i.test(label)) return registerHref;
  return "#form";
}

/** First button is red, the others outlined. Everything without its own target opens the page's form. */
export function CtaRow({ items, dark, className = "" }: { items: string[]; dark?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center ${className}`}>
      {items.map((label, i) => {
        const href = ctaHref(label);
        const main = i === 0;
        const call = href.startsWith("tel:");
        return (
          <Link
            key={label}
            href={href}
            className={`group inline-flex max-w-full items-center gap-3 rounded-full py-2 pl-6 pr-2 font-modern-body text-base font-semibold transition ${
              main
                ? "bg-brand-red-600 text-white shadow-lg shadow-brand-red/25 hover:bg-brand-red"
                : dark
                  ? "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-brand-navy"
                  : "border border-brand-blue/25 bg-white text-brand-navy hover:border-brand-blue"
            }`}
          >
            <span className="min-w-0">
              <Rich text={label} />
            </span>
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition ${
                main ? "bg-white text-brand-red-600" : "bg-brand-blue text-white"
              } ${call ? "" : "group-hover:rotate-45"}`}
            >
              {call ? <Phone className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-5 w-5" aria-hidden="true" />}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/** "Label: value" lines as tiles; lines without a label stay whole. */
export function Facts({ items, dark, columns = true }: { items: string[]; dark?: boolean; columns?: boolean }) {
  return (
    <ul className={`grid gap-3 ${columns && items.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => {
        const at = item.startsWith("[") ? -1 : item.indexOf(": ");
        return (
          <li
            key={item}
            className={`rounded-2xl border p-5 font-modern-body leading-relaxed ${
              dark ? "border-white/15 bg-white/10 text-white" : "border-slate-200 bg-white text-ink shadow-sm"
            }`}
          >
            {at > 0 && (
              <span className={`mb-1 block text-sm font-bold ${dark ? "text-brand-cyan" : "text-brand-blue"}`}>{item.slice(0, at + 1)} </span>
            )}
            <span className="font-medium">
              <Rich text={at > 0 ? item.slice(at + 2) : item} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Blocks in reading order, used inside a column or card. */
export function Blocks({ blocks, dark, lead }: { blocks: Block[]; dark?: boolean; lead?: boolean }) {
  return (
    <div className={`space-y-5 font-modern-body text-[17px] leading-relaxed ${dark ? "text-white/80" : "text-muted"}`}>
      {blocks.map((b, i) => {
        if (b.type === "table") return null;
        if (b.type === "p")
          return (
            <p key={i} className={lead && i === 0 ? "border-l-4 border-brand-cyan pl-5 text-lg font-medium text-ink" : undefined}>
              <Rich text={b.text} />
            </p>
          );
        if (b.type === "cta") return <CtaRow key={i} items={b.items} dark={dark} className="pt-2" />;
        if (b.type === "fact") return <Facts key={i} items={b.items} dark={dark} />;
        const List = b.type;
        return (
          <List key={i} className="space-y-3">
            {b.items.map((item, n) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-cyan text-xs font-bold text-white"
                  aria-hidden="true"
                >
                  {b.type === "ol" ? n + 1 : <Check className="h-4 w-4" />}
                </span>
                <span>
                  <Rich text={item} />
                </span>
              </li>
            ))}
          </List>
        );
      })}
    </div>
  );
}
