import { serviceIcons } from "@/components/shared/icons";
import { servicePages } from "@/data/navigation";
import { seo } from "@/data/pages";
import { copy, services } from "@/data/site";
import { CardSection } from "./CardSection";

const [, , , mumbai, pune] = servicePages;

const cards = [
  ...services.slice(0, 3).map((s) => ({ title: s.title, text: s.description, href: s.href, image: s.image, icon: serviceIcons[s.icon] })),
  { title: mumbai.label, text: seo.mumbai.description, href: mumbai.href, image: "/images/office-team.webp", icon: serviceIcons.briefcase },
  { title: pune.label, text: seo.pune.description, href: pune.href, image: "/images/factory-floor.webp", icon: serviceIcons.search },
];

/** A short block and link for each service page in the SEO plan. */
export function ServicePageCards() {
  return (
    <CardSection id="our-services" eyebrow={copy.services.eyebrow} title={copy.services.title} intro={copy.services.text} cards={cards} tone="tinted" />
  );
}
