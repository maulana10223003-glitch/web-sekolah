import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-emerald-800 py-24 text-white sm:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.25) 0, transparent 40%), radial-gradient(circle at 80% 80%, rgba(16,185,129,0.4) 0, transparent 45%)",
        }}
      />
      <Container className="relative flex flex-col items-center text-center">
        <p className="text-7xl font-black tracking-tight text-white/90 sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-brand-100/85">
          Maaf, halaman yang kamu cari mungkin sudah dipindahkan atau tidak tersedia. Silakan
          kembali ke beranda atau jelajahi halaman lainnya.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-900 shadow-sm transition hover:bg-brand-50"
          >
            <Icon name="arrowLeft" className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/berita"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Lihat Berita
          </Link>
        </div>
      </Container>
    </section>
  );
}
