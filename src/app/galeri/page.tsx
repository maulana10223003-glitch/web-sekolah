import type { Metadata } from "next";
import { Container } from "@/components/container";
import { CtaBanner } from "@/components/cta-banner";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Dokumentasi kegiatan belajar, praktik, dan aktivitas siswa SMK Al Amin Samarang.",
};

export default function GaleriPage() {
  return (
    <>
      <PageHero
        eyebrow="Dokumentasi"
        title="Galeri Sekolah"
        description="Sekilas potret kegiatan pembelajaran, praktik kejuruan, dan aktivitas kesiswaan di SMK Al Amin Samarang."
        crumbs={[{ label: "Galeri" }]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Momen Sekolah"
            title="Kegiatan dalam gambar"
            description="Dokumentasi kegiatan pembelajaran, praktik kejuruan, dan aktivitas kesiswaan di SMK Al Amin Samarang."
          />
          <div className="mt-10">
            <GalleryGrid />
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <CtaBanner
            title="Ingin melihat suasana sekolah secara langsung?"
            description="Kunjungi kampus kami atau hubungi pihak sekolah untuk mengatur jadwal kunjungan dan konsultasi program keahlian."
            primaryHref="/kontak"
            primaryLabel="Hubungi Kami"
            secondaryHref="/ppdb"
            secondaryLabel="Informasi PPDB"
          />
        </Container>
      </section>
    </>
  );
}
