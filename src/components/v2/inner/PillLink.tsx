import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/** Navy pill button used in the homepage header. */
export function PillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-full bg-brand-navy py-2 pl-6 pr-2 font-modern-body font-semibold text-white transition hover:bg-brand-blue"
    >
      {children}
      <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-red-600 transition group-hover:rotate-45">
        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
      </span>
    </Link>
  );
}
