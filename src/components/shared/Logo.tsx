import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "horizontal" | "stacked";
  className?: string;
  href?: string;
  priority?: boolean;
};

/**
 * The original Sai Agencies logo, unchanged. The horizontal version is the
 * company's own horizontal layout, rebuilt at high resolution from the master
 * artwork so it stays sharp on retina screens.
 */
export function Logo({ variant = "horizontal", className = "", href = "#top", priority }: LogoProps) {
  const img =
    variant === "horizontal" ? (
      <Image
        src="/brand/sai-agencies-logo-horizontal.png"
        alt="Sai Agencies logo"
        width={1436}
        height={420}
        priority={priority}
        className={`h-11 w-auto sm:h-12 ${className}`}
        sizes="200px"
      />
    ) : (
      <Image
        src="/brand/sai-agencies-logo.png"
        alt="Sai Agencies logo"
        width={924}
        height={716}
        className={`h-24 w-auto ${className}`}
        sizes="160px"
      />
    );

  return (
    <Link href={href} aria-label={href.startsWith("#") ? "Sai Agencies – back to top" : "Sai Agencies – Home"} className="inline-flex shrink-0 items-center">
      {img}
    </Link>
  );
}
