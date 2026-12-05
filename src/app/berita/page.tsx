import type { Metadata } from "next";
import { Container } from "@/components/container";
import { NewsCard } from "@/components/news-card";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { news } from "@/lib/content";

export const metadata: Metadata = {
  title: "Berita & Kegiatan",
  description:
    "Kumpulan berita, kegiatan, prestasi, dan pengumuman terbaru dari SMK Al Amin Samarang.",
};

export default function BeritaPage() {
  return (
    <>
      <PageHero
        eyebrow="Informasi"
        title="Berita & Kegiatan"
        description="Ikuti kabar terbaru seputar kegiatan pembelajaran, prestasi siswa, dan pengumuman resmi sekolah."
        crumbs={[{ label: "Berita" }]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Arsip"
            title="Semua berita"
            description="Informasi terbaru dari SMK Al Amin Samarang, disusun dari yang paling baru."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((post, index) => (
              <div
                key={post.slug}
                className={index === 0 ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <NewsCard post={post} featured={index === 0} />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
