import type { Metadata } from "next";
import { Container } from "@/components/container";
import { Icon, type IconName } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Alamat, telepon, email, dan lokasi SMK Al Amin Samarang, Kabupaten Garut.",
};

const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Halo, saya ingin bertanya tentang SMK Al Amin Samarang.",
)}`;

const contactCards: {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
}[] = [
  {
    icon: "mapPin",
    label: "Alamat",
    value: fullAddress,
  },
  {
    icon: "phone",
    label: "Telepon",
    value: site.contact.phoneDisplay,
    href: `tel:${site.contact.phone}`,
  },
  {
    icon: "mail",
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
  },
  {
    icon: "clock",
    label: "Jam Layanan",
    value: site.contact.hours,
  },
];

export default function KontakPage() {
  return (
    <>
      <PageHero
        eyebrow="Hubungi Kami"
        title="Kontak & Lokasi"
        description="Punya pertanyaan seputar pendaftaran, program keahlian, atau kerja sama? Silakan hubungi kami melalui saluran berikut."
        crumbs={[{ label: "Kontak" }]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => {
              const content = (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon name={card.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    {card.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900">
                    {card.value}
                  </p>
                </>
              );

              return card.href ? (
                <a
                  key={card.label}
                  href={card.href}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={card.label}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container className="grid gap-6 lg:grid-cols-[1.6fr_0.8fr] lg:items-stretch">
          <div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              <iframe
                title={`Lokasi ${site.name}`}
                src={site.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[24rem] w-full border-0"
              />
            </div>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition hover:text-brand-900"
            >
              Buka di Google Maps
              <Icon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-emerald-900 p-8 text-white shadow-lg shadow-brand-900/20">
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-brand-100 ring-1 ring-white/15">
                <Icon name="phone" className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-xl font-bold tracking-tight">Butuh respons cepat?</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-50/85">
                Hubungi kami melalui WhatsApp pada jam layanan sekolah untuk mendapatkan
                informasi lebih cepat.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-brand-900 transition hover:bg-brand-50"
            >
              Chat via WhatsApp
              <Icon name="arrowRight" className="h-4 w-4" />
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
