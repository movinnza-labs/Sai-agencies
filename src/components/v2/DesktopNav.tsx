"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { navigation, type NavItem } from "@/data/navigation";

const isActive = (item: NavItem, pathname: string) =>
  pathname === item.href || !!item.children?.some((c) => c.href === pathname);

/** Pill menu. Submenus open on hover, or with the arrow button for keyboard and touch. */
export function DesktopNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <nav
      aria-label="Main"
      className="hidden lg:block"
      onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
    >
      <ul className="flex items-center gap-0.5 rounded-full bg-brand-navy/[0.04] p-1">
        {navigation.map((item) => {
          const active = isActive(item, pathname);
          const expanded = open === item.label;
          return (
            <li
              key={item.label}
              className="relative"
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.children ? item.label : null)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
            >
              <div
                className={`flex items-center rounded-full font-modern-body text-[15px] font-medium transition hover:bg-white hover:text-brand-blue hover:shadow-sm ${
                  active ? "bg-white text-brand-blue shadow-sm" : "text-ink"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(null)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-full py-2 ${item.children ? "pl-3.5 pr-1" : "px-3.5"}`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    type="button"
                    aria-label={`${item.label} submenu`}
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : item.label)}
                    className="grid h-9 w-7 place-items-center rounded-full pr-1"
                  >
                    <ChevronDown className={`h-4 w-4 transition ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                )}
              </div>
              {item.children && expanded && (
                <div className="absolute left-0 top-full pt-3">
                  <ul className="w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_25px_50px_-15px_rgba(0,44,73,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onClick={() => setOpen(null)}
                          aria-current={pathname === c.href ? "page" : undefined}
                          className="block rounded-xl px-4 py-3 font-modern-body text-[15px] font-medium text-ink transition hover:bg-brand-blue-50 hover:text-brand-blue aria-[current=page]:text-brand-blue"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
