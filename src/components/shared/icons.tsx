import {
  Briefcase,
  CalendarDays,
  CircleCheck,
  CircleParking,
  ClipboardList,
  Clock,
  FolderOpen,
  HardHat,
  Keyboard,
  Landmark,
  ListChecks,
  Plane,
  Search,
  ShieldCheck,
  Shirt,
  Sparkles,
  Sprout,
  Stethoscope,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { ProcessIcon, ServiceIcon, ServiceLineIcon } from "@/data/site";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  hardhat: HardHat,
  clock: Clock,
  briefcase: Briefcase,
  landmark: Landmark,
  search: Search,
  users: Users,
};

export const serviceLineIcons: Record<ServiceLineIcon, LucideIcon> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  shirt: Shirt,
  sprout: Sprout,
  utensils: Utensils,
  calendar: CalendarDays,
  keyboard: Keyboard,
  folder: FolderOpen,
  parking: CircleParking,
};

export const processIcons: Record<ProcessIcon, LucideIcon> = {
  clipboard: ClipboardList,
  search: Search,
  check: CircleCheck,
  medical: Stethoscope,
  list: ListChecks,
  travel: Plane,
};

type SvgProps = { className?: string };

/** Brand icons (lucide-react no longer ships brand marks). */
export function FacebookIcon({ className = "h-4 w-4" }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63A20.9 20.9 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z" />
    </svg>
  );
}

export function YoutubeIcon({ className = "h-4 w-4" }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19 26.3 26.3 0 0 0 2 12a26.3 26.3 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.3 26.3 0 0 0 22 12a26.3 26.3 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

export const socialIcons = { Facebook: FacebookIcon, YouTube: YoutubeIcon } as const;
