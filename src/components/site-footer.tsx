import Link from "next/link";
import { programs } from "@/lib/content";
import { fullAddress, navLinks, site } from "@/lib/site";
import { Icon, type IconName } from "./icons";
import { Logo } from "./logo";

const socialLinks: { href: string; label: string; icon: IconName }[] = [
  { href: site.social.facebook, label: "Facebook", icon: "facebook" },
  { href: site.social.instagram, label: "Instagram", icon: "instagram" },
  { href: site.social.youtube, label: "YouTube", icon: "youtube" },
];

const quickLinks = [...navLinks, { href: "/ppdb", label: "PPDB" }];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-950 text-brand-50">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-100/70">
            {site.description}
          </p>
          <div className="mt-5 flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-brand-100 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
              >
                <Icon name={social.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Tautan Cepat
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-brand-100/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Program Keahlian
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {programs.map((program) => (
              <li key={program.slug}>
                <Link
                  href={`/jurusan#${program.slug}`}
                  className="text-brand-100/70 transition hover:text-white"
                >
                  {program.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Kontak
          </h2>
          <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10">
            <iframe
              title={`Lokasi ${site.name} di Google Maps`}
              src={site.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="pointer-events-none h-32 w-full border-0 sm:h-36"
            />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka lokasi ${site.name} di Google Maps`}
              className="group absolute inset-0 flex items-end bg-gradient-to-t from-brand-950/85 via-brand-950/10 to-transparent p-3"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                Buka di Google Maps
                <Icon
                  name="arrowRight"
                  className="h-3 w-3 transition group-hover:translate-x-0.5"
                />
              </span>
            </a>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-brand-100/70">
            <li className="flex gap-3">
              <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>{fullAddress}</span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <a href={`tel:${site.contact.phone}`} className="transition hover:text-white">
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <a href={`mailto:${site.contact.email}`} className="break-all transition hover:text-white">
                {site.contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
              <span>{site.contact.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-brand-100/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p>NPSN {site.npsn}</p>
        </div>
      </div>
    </footer>
  );
}
