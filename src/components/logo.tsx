import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const title = variant === "light" ? "text-white" : "text-slate-900";
  const subtitle = variant === "light" ? "text-brand-100/75" : "text-slate-500";
  const logoSrc =
    variant === "light"
      ? "/images/brand/logosekolah.jpeg"
      : "/images/brand/logoterang.jpeg";

  return (
    <Link
      href="/"
      className={`group flex items-center gap-3 ${className}`}
      aria-label={`${site.name} - Beranda`}
    >
      <Image
        src={logoSrc}
        alt={site.name}
        width={44}
        height={44}
        className="h-11 w-11 rounded-full object-cover transition-transform group-hover:-translate-y-0.5"
        priority
      />
      <span className="flex flex-col leading-tight">
        <span className={`text-[15px] font-bold tracking-tight ${title}`}>
          {site.name}
        </span>
        <span className={`text-[11px] font-medium ${subtitle}`}>
          Samarang &middot; Garut
        </span>
      </span>
    </Link>
  );
}
