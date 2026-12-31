import { MessageCircle } from "lucide-react";
import { company } from "@/data/site";

/** Renders only once a confirmed number is set in company.whatsapp. */
export function WhatsAppButton({ className = "" }: { className?: string }) {
  if (!company.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${company.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-modern-body font-semibold transition ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp
    </a>
  );
}
