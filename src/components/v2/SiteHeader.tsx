"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";

export function SiteHeader() {
  const path = usePathname();
  return <Header pathname={path.endsWith("/") ? path : `${path}/`} />;
}
