import type { Metadata } from "next";
import { Container } from "@/components/container";
import { CtaBanner } from "@/components/cta-banner";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { profile, values } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Profil Sekolah",
  description:
    "Profil, sejarah, visi dan misi, serta struktur organisasi SMK Al Amin Samarang.",
};

const facts = [
  { label: "Nama Sekolah", value: site.legalName },
  { label: "NPSN", value: site.npsn },
  { label: "Status", value: "Swasta" },
  { label: "Akreditasi", value: `Peringkat ${site.accreditation}` },
  { label: "Tahun Berdiri", value: String(site.foundedYear) },
  { label: "Kurikulum", value: "Kurikulum Merdeka" },
];

export default function ProfilPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title="Profil SMK Al Amin Samarang"
        description="Mengenal lebih dekat sejarah, arah, dan nilai-nilai yang menjadi landasan kami dalam menyelenggarakan pendidikan kejuruan."
        crumbs={[{ label: "Profil" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Sejarah Singkat"
              title="Tumbuh bersama masyarakat sejak 2009"
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {profile.history.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Data Singkat
              </p>
            </div>
            <dl className="divide-y divide-slate-100 px-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-sm text-slate-500">{fact.label}</dt>
                  <dd className="text-right text-sm font-semibold text-slate-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-emerald-900 p-8 text-white shadow-lg shadow-brand-900/20">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-brand-100 ring-1 ring-white/15">
              <Icon name="sparkles" className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-2xl font-bold tracking-tight">Visi</h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-50/90 sm:text-base">
              {profile.vision}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Icon name="book" className="h-5 w-5" />
            </span>
            <h2 className="mt-6 text-2xl font-bold tracking-tight text-slate-900">Misi</h2>
            <ul className="mt-4 space-y-3">
              {profile.missions.map((mission) => (
                <li key={mission} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                  {mission}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-brand-700 to-brand-950 shadow-xl shadow-brand-900/20">
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: "radial-gradient(circle at 30% 20%, white 0, transparent 45%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-between p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Berdiri sejak
              </p>
              <div>
                <p className="text-6xl font-bold leading-none text-white">
                  {site.foundedYear}
                </p>
                <p className="mt-3 text-lg font-semibold text-white">{site.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{site.tagline}</p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Profil Sekolah"
              title="Sekolah Kejuruan Berbasis Kompetensi"
              description="Tumbuh bersama potensi daerah, menyiapkan lulusan siap kerja."
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {profile.history.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Nilai-Nilai Kami"
            title="Fondasi dalam mendidik dan membina siswa"
            align="center"
            description="Empat nilai utama yang kami tanamkan melalui pembelajaran, pembiasaan, dan keteladanan."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon name={value.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{value.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Struktur Organisasi"
            title="Tim manajemen sekolah"
            description="Susunan pengelola SMK Al Amin Samarang dalam menjalankan kegiatan pendidikan."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.structure.map((item) => (
              <div
                key={item.role}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name="users" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.role}</p>
                  <p className="text-xs text-slate-500">{item.name}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <CtaBanner
            title="Ingin mengenal sekolah lebih jauh?"
            description="Kunjungi kami langsung, atau hubungi panitia untuk informasi seputar program keahlian dan pendaftaran siswa baru."
            primaryHref="/ppdb"
            primaryLabel="Informasi PPDB"
            secondaryHref="/kontak"
            secondaryLabel="Hubungi Kami"
          />
        </Container>
      </section>
    </>
  );
}
