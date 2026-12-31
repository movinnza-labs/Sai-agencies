import { Reveal } from "@/components/shared/Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id?: string;
  theme?: "light" | "dark";
  className?: string;
};

export function Heading({ eyebrow, title, intro, id, theme = "light", className = "" }: Props) {
  const dark = theme === "dark";
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      {eyebrow && (<p
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-modern-body text-xs font-bold uppercase tracking-[0.18em] ${
          dark ? "bg-white/10 text-brand-cyan" : "bg-brand-red-50 text-brand-red-600"
        }`}
      >
        {eyebrow}
      </p>)}
      <h2
        id={id}
        className={`${eyebrow ? "mt-5" : ""} font-modern text-3xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-5xl ${
          dark ? "text-white" : "text-brand-navy-900"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 font-modern-body text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
