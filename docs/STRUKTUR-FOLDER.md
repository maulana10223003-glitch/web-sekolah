# Panduan Struktur Folder — web-sekolah

Dokumen ini menjelaskan susunan folder proyek dan lokasi untuk mengubah foto,
teks, dan data. Ditujukan untuk membantu siapa pun yang baru membuka proyek ini.

## 1. Gambaran besar

Ada 2 dunia utama:

| Folder | Isinya | Analogi |
| --- | --- | --- |
| `public/` | File mentah: foto, logo, favicon | Lemari file/gambar |
| `src/` | Kode: halaman, komponen, data | Dapur + ruang tamu |

Aturan emas: foto disimpan di `public/images/`, lalu dipanggil dengan path
`"/images/..."` dari kode.

## 2. Struktur lengkap (yang penting saja)

```text
web-sekolah/
├─ public/
│  ├─ images/
│  │  ├─ brand/              ← aset identitas sekolah
│  │  │  ├─ background.jpeg  ← foto hero beranda
│  │  │  ├─ logosekolah.jpeg ← logo (dipakai footer)
│  │  │  └─ logoterang.jpeg  ← logo (dipakai header)
│  │  ├─ galeri/             ← foto kegiatan & pembelajaran
│  │  │  ├─ kegiatan-akuntansi.jpeg
│  │  │  ├─ kegiatan-perikanan-1.jpeg
│  │  │  ├─ kegiatan-perikanan-2.jpeg
│  │  │  ├─ pelaksanaan-ujian.jpeg
│  │  │  └─ fotoprakerin.jpeg
│  │  └─ guru/               ← khusus foto guru & tenaga pendidik
│  │     ├─ .gitkeep
│  │     └─ fotogururame.jpeg
│  └─ *.svg                  ← file bawaan Next.js (abaikan)
│
├─ src/
│  ├─ app/                   ← 1 folder = 1 halaman/URL
│  │  ├─ page.tsx            ← beranda "/"
│  │  ├─ profil/page.tsx     ← "/profil"
│  │  ├─ jurusan/page.tsx    ← "/jurusan"
│  │  ├─ berita/page.tsx     ← "/berita"
│  │  ├─ berita/[slug]/page.tsx ← detail berita
│  │  ├─ galeri/page.tsx     ← "/galeri"
│  │  ├─ ppdb/page.tsx       ← "/ppdb"
│  │  ├─ kontak/page.tsx     ← "/kontak"
│  │  ├─ layout.tsx          ← bungkus semua halaman (header/footer)
│  │  └─ globals.css         ← warna & style global
│  │
│  ├─ components/            ← potongan UI yang dipakai berulang
│  │  ├─ logo.tsx            ← komponen logo
│  │  ├─ gallery-grid.tsx    ← tampilan grid galeri
│  │  ├─ gallery-showcase.tsx ← tampilan galeri di beranda
│  │  ├─ staff-carousel.tsx  ← kartu guru (mendukung foto)
│  │  ├─ news-card.tsx       ← kartu berita
│  │  ├─ site-header.tsx     ← header/navbar
│  │  └─ site-footer.tsx     ← footer
│  │
│  └─ lib/                   ← DATA & KONFIGURASI (bukan tampilan)
│     ├─ site.ts             ← nama sekolah, alamat, kontak, link video
│     ├─ content.ts          ← teks berita, galeri, jurusan, profil
│     └─ tones.ts            ← daftar warna gradien
│
├─ docs/                     ← dokumentasi (file ini)
├─ next.config.ts            ← config Next.js
└─ package.json              ← daftar perintah npm
```

## 3. Foto dipakai di mana sekarang?

| Foto | File fisik | Dipakai di kode |
| --- | --- | --- |
| Background hero beranda | `public/images/brand/background.jpeg` | `src/app/page.tsx` |
| Logo header (navbar atas) | `public/images/brand/logoterang.jpeg` | `src/components/logo.tsx` |
| Logo footer | `public/images/brand/logosekolah.jpeg` | `src/components/logo.tsx` |
| Foto kegiatan galeri | `public/images/galeri/*` | `src/lib/content.ts` (field `image` di `gallery`) |
| Foto kunjungan industri | `public/images/galeri/kegiatan-perikanan-1.jpeg` | berita `kunjungan-industri-balai-perikanan` |
| Foto Prakerin | `public/images/galeri/fotoprakerin.jpeg` | berita `prakerin-siswa-kelas-xi` |
| Foto guru bersama | `public/images/guru/fotogururame.jpeg` | item galeri `guru-bersama` |
| Foto guru per orang | `public/images/guru/*` | `src/lib/content.ts` (field `image` di `staff`) |

## 4. Cara ganti foto (resep cepat)

### A. Ganti foto hero / logo (paling gampang)

Cukup timpa file-nya di `public/images/brand/`, nama harus sama.

- Ganti `background.jpeg` → simpan ulang sebagai `background.jpeg` (jpg).
- Ganti `logoterang.jpeg` / `logosekolah.jpeg` → timpa dengan nama sama.
- Refresh browser. Selesai, tanpa ubah kode.

### B. Kalau nama file baru

Ubah path-nya:

- Hero: `src/app/page.tsx` → `src="/images/brand/nama-baru.jpg"`
- Logo: `src/components/logo.tsx` → sesuaikan path.
- Galeri: tambah/ubah field `image` item terkait di `src/lib/content.ts`.

### C. Ganti teks/data

- Berita, galeri, jurusan, profil → `src/lib/content.ts`
- Nama sekolah, alamat, kontak, video → `src/lib/site.ts`

## 5. Soal GALERI, BERITA & GURU

### Galeri

Item galeri punya field opsional `image`:

```ts
{ id: "pembenihan-ikan", title: "...", category: "Perikanan", tone: "ocean", image: "/images/galeri/kegiatan-perikanan-2.jpeg" }
```

- Simpan foto kegiatan di `public/images/galeri/`.
- Isi `image` pada item terkait di `src/lib/content.ts`.
- Bila `image` kosong, `gallery-grid.tsx` dan `gallery-showcase.tsx` otomatis
  memakai gradien warna + ikon sebagai fallback.

### Berita

`NewsPost` punya field opsional `image`:

```ts
{ slug: "prakerin-siswa-kelas-xi", title: "...", tone: "amber", image: "/images/galeri/fotoprakerin.jpeg", ... }
```

- Simpan foto berita di `public/images/galeri/` (atau folder lain yang sesuai).
- Isi `image` pada post terkait di `src/lib/content.ts`.
- `news-card.tsx` dan hero `src/app/berita/[slug]/page.tsx` otomatis memakai
  `<Image fill>` dan fallback gradien bila `image` kosong.

### Guru

Folder `public/images/guru/` khusus untuk foto guru dan tenaga pendidik.
Foto otomatis terpasang ke kartu guru lewat `src/lib/staff.ts`: nama file
dicocokkan dengan slug nama di data `staff`.

1. Simpan foto portrait **3:4** (mis. 900×1200 px), format `.jpg`/`.jpeg`/`.png`/`.webp`, ukuran < 500 KB.
2. Nama file = nama guru, lowercase, spasi jadi strip, tanpa gelar.
   Contoh: `Agus Yuniantoro` → `public/images/guru/agus-yuniantoro.jpeg`.
3. Tidak perlu ubah kode. Foto langsung muncul saat dev/build berikutnya.
   Bila file belum ada, kartu memakai fallback inisial + gradien.
4. Untuk nama file yang berbeda dari nama guru, isi manual `image` di entri `staff` (`content.ts`).

## 6. Aturan praktis

- Nama file huruf kecil, pakai tanda strip, tanpa spasi: `foto-upacara.jpg`.
- Format disarankan `.webp` atau `.jpg`; ukuran wajar (< 500 KB).
- Path di kode case-sensitive (`background.jpeg` ≠ `Background.jpeg`).
- Folder `public/` otomatis menjadi root URL:
  `public/images/galeri/a.jpg` → `/images/galeri/a.jpg`.
- Untuk produksi jalankan `npm run build`, hasilnya ada di `out/`.

## 7. Perintah npm

- `npm run dev` — server development di http://localhost:3000
- `npm run build` — build statis ke folder `out/`
- `npm run lint` — cek lint
- `npx tsc --noEmit` — cek tipe TypeScript

Catatan: `npm start` tidak berfungsi pada konfigurasi static export ini.
