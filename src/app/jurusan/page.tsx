import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { CtaBanner } from "@/components/cta-banner";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { programs } from "@/lib/content";
import { toneGradient } from "@/lib/tones";

export const metadata: Metadata = {
  title: "Program Keahlian",
  description:
    "Program keahlian SMK Al Amin Samarang: perikanan, teknik komputer dan jaringan, serta akuntansi dan keuangan lembaga.",
};

export default function JurusanPage() {
  return (
    <>
      <PageHero
        eyebrow="Akademik"
        title="Program Keahlian"
        description="Kurikulum berbasis praktik yang dirancang agar siswa menguasai kompetensi inti dan siap bersaing di dunia kerja maupun melanjutkan pendidikan."
        crumbs={[{ label: "Program Keahlian" }]}
      />

      <section className="py-16 sm:py-20">
        <Container className="space-y-8 sm:space-y-12">
          {programs.map((program, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={program.slug}
                id={program.slug}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm"
              >
                <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                  <div
                    className={`relative flex min-h-[16rem] flex-col justify-between bg-gradient-to-br ${toneGradient[program.tone]} p-8 text-white ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 25% 20%, white 0, transparent 45%), radial-gradient(circle at 85% 85%, black 0, transparent 50%)",
                      }}
                    />
                    <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                      <Icon name={program.icon} className="h-7 w-7" />
                    </span>
                    <div className="relative">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                        Program Keahlian
                      </p>
                      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                        {program.name}
                      </h2>
                      <p className="mt-1 text-sm text-white/80">{program.shortName}</p>
                    </div>
                  </div>

                  <div className={`p-8 sm:p-10 ${reversed ? "lg:order-1" : ""}`}>
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      {program.description}
                    </p>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Kompetensi
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {program.competencies.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2.5 text-sm leading-relaxed text-slate-600"
                            >
                              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                                <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.4} />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Prospek Karier
                        </h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {program.careers.map((career) => (
                            <li
                              key={career}
                              className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700"
                            >
                              {career}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Link
                      href="/ppdb"
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
                    >
                      Daftar program ini
                      <Icon name="arrowRight" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <CtaBanner
            title="Masih bingung memilih program keahlian?"
            description="Tim kami siap membantu kamu menemukan program yang paling sesuai dengan minat dan bakat. Hubungi sekolah untuk konsultasi gratis."
            primaryHref="/kontak"
            primaryLabel="Konsultasi"
            secondaryHref="/ppdb"
            secondaryLabel="Lihat PPDB"
          />
        </Container>
      </section>
    </>
  );
}
