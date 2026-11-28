import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  href = "/",
  className,
  compact = false,
  light = false,
}: {
  href?: string;
  className?: string;
  compact?: boolean;
  light?: boolean;
}) {
  const inner = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative h-9 w-9 shrink-0 overflow-hidden rounded-full border transition-colors",
          light ? "border-champagne/40" : "border-soft-gold/50"
        )}
      >
        <Image
          src="/logo.png"
          alt="Eternal Moments"
          fill
          sizes="36px"
          priority
          className="object-cover"
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-lg font-medium tracking-tight",
              light ? "text-ivory" : "text-dark-brown"
            )}
          >
            Eternal Moments
          </span>
          <span
            className={cn(
              "mt-0.5 text-[10px] uppercase tracking-[0.24em]",
              light ? "text-champagne/80" : "text-soft-gold-dark"
            )}
          >
            Editorial Invitations
          </span>
        </span>
      )}
    </span>
  );

  if (!href) return inner;
  return (
    <Link href={href} className="group focus:outline-none">
      {inner}
    </Link>
  );
}
