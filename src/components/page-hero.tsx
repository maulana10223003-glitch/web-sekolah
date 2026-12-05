import Link from "next/link";
import { Icon } from "./icons";
import { Container } from "./container";

export type Crumb = { label: string; href?: string };

export function PageHero({
  title,
  description,
  eyebrow,
  crumbs = [],
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-emerald-800 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.18) 0, transparent 40%), radial-gradient(circle at 85% 10%, rgba(16,185,129,0.35) 0, transparent 45%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <Container className="relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-brand-100/80">
          <Link href="/" className="transition hover:text-white">
            Beranda
          </Link>
          {crumbs.map((crumb) => (
            <span key={crumb.label} className="flex items-center gap-2">
              <Icon name="chevronRight" className="h-3.5 w-3.5 text-brand-200/60" />
              {crumb.href ? (
                <Link href={crumb.href} className="transition hover:text-white">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        {eyebrow ? (
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-100 ring-1 ring-white/15">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-100/85 sm:text-base">
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
