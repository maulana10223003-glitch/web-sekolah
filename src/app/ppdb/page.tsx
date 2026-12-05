import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ppdb } from "@/lib/content";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "PPDB 2027/2028",
  description:
    "Informasi Penerimaan Peserta Didik Baru (PPDB) SMK Al Amin Samarang tahun ajaran 2027/2028: jadwal, persyaratan, dan alur pendaftaran.",
};

const whatsappUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  "Halo, saya ingin bertanya tentang PPDB SMK Al Amin Samarang.",
)}`;

export default function PpdbPage() {
  return (
    <>
      <PageHero
        eyebrow="Penerimaan Siswa Baru"
        title="PPDB Tahun Ajaran 2027/2028"
        description={ppdb.intro}
        crumbs={[{ label: "PPDB" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_0.9fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Jadwal"
              title="Tahapan pendaftaran"
              description="Perhatikan jadwal berikut agar kamu tidak melewatkan setiap tahapan seleksi."
            />

            <ol className="mt-8 space-y-6">
              {ppdb.timeline.map((item, index) => (
                <li key={item.phase} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white shadow-sm">
                    {index + 1}
                  </span>
                  <div className="pt-0.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                      {item.phase}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">{item.date}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                Butuh bantuan?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Panitia PPDB siap membantu proses pendaftaranmu. Hubungi kami pada jam kerja.
              </p>
              <div className="mt-5 space-y-3 text-sm">
                <a
                  href={`tel:${site.contact.phone}`}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-slate-700 transition hover:bg-slate-100"
                >
                  <Icon name="phone" className="h-4 w-4 text-brand-700" />
                  {site.contact.phoneDisplay}
                </a>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-slate-700 transition hover:bg-slate-100"
                >
                  <Icon name="mail" className="h-4 w-4 text-brand-700" />
                  <span className="break-all">{site.contact.email}</span>
                </a>
                <div className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3 text-slate-700">
                  <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                  <span>{fullAddress}</span>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
              >
                Tanya lewat WhatsApp
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
            </div>

          </aside>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Icon name="book" className="h-5 w-5" />
            </span>
            <h2 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
              Persyaratan pendaftaran
            </h2>
            <ul className="mt-4 space-y-3">
              {ppdb.requirements.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Icon name="arrowRight" className="h-5 w-5" />
            </span>
            <h2 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
              Alur pendaftaran
            </h2>
            <ol className="mt-4 space-y-3">
              {ppdb.steps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <Link
              href="/kontak"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
            >
              Hubungi panitia PPDB
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
