import Link from "next/link";
import { SITE } from "@/lib/site";

export function Logo({
  className = "",
  showName = true,
}: {
  className?: string;
  showName?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} — home`}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="relative grid h-9 w-9 place-items-center">
        <svg
          viewBox="0 0 40 40"
          className="h-9 w-9"
          fill="none"
          aria-hidden
        >
          <path
            d="M20 4 35 34H28.4L20 17.4 11.6 34H5L20 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
            className="text-gold transition-colors duration-500 group-hover:text-gold-soft"
          />
          <path
            d="M14.4 27.2h11.2"
            stroke="currentColor"
            strokeWidth="1.2"
            className="text-gold"
          />
        </svg>
        <span className="absolute inset-0 -z-10 rounded-full bg-gold/10 blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      {showName && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-2xl tracking-[0.32em] text-cream">
            {SITE.name}
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.42em] text-muted-2">
            Studio
          </span>
        </span>
      )}
    </Link>
  );
}
