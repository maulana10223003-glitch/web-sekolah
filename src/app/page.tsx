import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { CtaBanner } from "@/components/cta-banner";
import { GalleryShowcase } from "@/components/gallery-showcase";
import { Icon } from "@/components/icons";
import { NewsCard } from "@/components/news-card";
import { ProgramCard } from "@/components/program-card";
import { SectionHeading } from "@/components/section-heading";
import { StaffCarousel } from "@/components/staff-carousel";
import { extracurriculars, gallery, news, profile, programs, stats } from "@/lib/content";
import { getStaffWithImages } from "@/lib/staff";
import { site } from "@/lib/site";
import { toneGradient } from "@/lib/tones";

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden text-white">
        <Image
          src="/images/brand/background.jpeg"
          alt="Suasana SMK Al Amin Samarang"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/75 to-brand-900/40" />

        <Container className="relative grid w-full gap-10 py-14 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-100 ring-1 ring-white/15">
              SMK Al Amin Samarang
              <span className="h-1 w-1 rounded-full bg-brand-300" />
              Akreditasi {site.accreditation}
            </p>
            <h1 className="mt-5 max-w-2xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-brand-100/85 sm:text-base">
              {site.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/ppdb"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-900 shadow-sm transition hover:bg-brand-50"
              >
                Daftar PPDB
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Profil Sekolah
              </Link>
            </div>
          </div>

          <div className="relative hidden w-full max-w-md justify-self-end lg:block">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/20 backdrop-blur-md">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-white">Informasi PPDB</p>
                <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-950">
                  Dibuka
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold tracking-tight">2027 / 2028</p>
              <p className="mt-1 text-sm text-brand-100/80">
                Pendaftaran gelombang pertama dibuka untuk lulusan SMP/MTs.
              </p>
              <Link
                href="/ppdb"
                className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-brand-900 transition hover:bg-brand-50"
              >
                Lihat alur pendaftaran
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative z-10 -mt-10">
        <Container>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-xl shadow-slate-900/5 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4 bg-white p-5 sm:p-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon name={stat.icon} className="h-5 w-5" />
                </span>
                <div>
                  <dt className="text-2xl font-bold tracking-tight text-slate-900">{stat.value}</dt>
                  <dd className="text-xs leading-tight text-slate-500">{stat.label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-brand-100 via-brand-50 to-white py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative aspect-video overflow-hidden rounded-[2rem] bg-slate-900 shadow-xl shadow-brand-900/20">
            <iframe
              src={site.profileVideoEmbedUrl}
              title={`Video profil ${site.name}`}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="Profil Sekolah"
              title="Tentang Kami"
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>{profile.summary}</p>
            </div>
            <Link
              href="/profil"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
            >
              Lihat profil lengkap
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-slate-200/70 to-slate-100 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Program Keahlian"
            title="Pilih jalur kompetensi terbaikmu"
            description="Tiga program keahlian yang dirancang selaras dengan kebutuhan dunia kerja dan potensi daerah."
            action={
              <Link
                href="/jurusan"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-800"
              >
                Lihat semua
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-5">
            {programs.map((program) => (
              <div
                key={program.slug}
                className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
              >
                <ProgramCard program={program} />
              </div>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-4xl border-t border-slate-200 pt-10">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                Ekstrakurikuler
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Kembangkan minat dan bakatmu
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Selain kegiatan belajar di kelas, siswa dapat menyalurkan minat dan bakat melalui
                berbagai ekstrakurikuler yang aktif di sekolah.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {extracurriculars.map((eskul) => (
                <div
                  key={eskul.name}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-2 pl-2 pr-4 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-800 hover:shadow-md"
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ${toneGradient[eskul.tone]} text-white`}
                  >
                    <Icon name={eskul.icon} className="h-4 w-4" />
                  </span>
                  {eskul.name}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-brand-100 to-brand-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Guru & Karyawan"
            title="Orang-orang di balik SMK Al Amin"
            description="Tenaga pendidik dan kependidikan yang mendampingi siswa tumbuh kompeten dan berkarakter."
          />
          <StaffCarousel members={getStaffWithImages()} />
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Galeri"
            title="Momen dan kegiatan sekolah"
            description="Sekilas potret kegiatan pembelajaran, praktik kejuruan, dan aktivitas kesiswaan di SMK Al Amin Samarang."
            action={
              <Link
                href="/galeri"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-800"
              >
                Lihat galeri
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            }
          />
          <GalleryShowcase items={gallery.slice(0, 4)} />
        </Container>
      </section>

      <section className="bg-slate-100 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Berita & Kegiatan"
            title="Kabar terbaru dari sekolah"
            description="Ikuti perkembangan kegiatan, prestasi, dan informasi penting dari SMK Al Amin Samarang."
            action={
              <Link
                href="/berita"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-800"
              >
                Semua berita
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.slice(0, 3).map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-gradient-to-b from-white to-brand-100 py-16 sm:py-20">
        <Container>
          <CtaBanner
            title="Siap menjadi bagian dari SMK Al Amin?"
            description="Daftarkan dirimu pada PPDB tahun ajaran 2027/2028 atau hubungi kami untuk informasi lebih lanjut mengenai program keahlian."
          />
        </Container>
      </section>
    </>
  );
}
