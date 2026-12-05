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
`"/images/namafile.jpg"` dari kode.

## 2. Struktur lengkap (yang penting saja)

```text
web-sekolah/
├─ public/
│  ├─ images/
│  │  ├─ background.jpeg   ← foto hero beranda
│  │  ├─ logosekolah.jpeg  ← logo (dipakai footer)
│  │  └─ logoterang.jpeg   ← logo (dipakai header)
│  └─ *.svg                ← file bawaan Next.js (abaikan)
│
├─ src/
│  ├─ app/                 ← 1 folder = 1 halaman/URL
│  │  ├─ page.tsx          ← beranda "/"
│  │  ├─ profil/page.tsx   ← "/profil"
│  │  ├─ jurusan/page.tsx  ← "/jurusan"
│  │  ├─ berita/page.tsx   ← "/berita"
│  │  ├─ berita/[slug]/page.tsx ← detail berita
│  │  ├─ galeri/page.tsx   ← "/galeri"
│  │  ├─ ppdb/page.tsx     ← "/ppdb"
│  │  ├─ kontak/page.tsx   ← "/kontak"
│  │  ├─ layout.tsx        ← bungkus semua halaman (header/footer)
│  │  └─ globals.css       ← warna & style global
│  │
│  ├─ components/          ← potongan UI yang dipakai berulang
│  │  ├─ logo.tsx          ← komponen logo
│  │  ├─ gallery-grid.tsx  ← tampilan grid galeri
│  │  ├─ news-card.tsx     ← kartu berita
│  │  ├─ site-header.tsx   ← header/navbar
│  │  └─ site-footer.tsx   ← footer
│  │
│  └─ lib/                 ← DATA & KONFIGURASI (bukan tampilan)
│     ├─ site.ts           ← nama sekolah, alamat, kontak, link video
│     ├─ content.ts        ← teks berita, galeri, jurusan, profil
│     └─ tones.ts          ← daftar warna gradien
│
├─ docs/                   ← dokumentasi (file ini)
├─ next.config.ts          ← config Next.js
└─ package.json            ← daftar perintah npm
```

## 3. Foto dipakai di mana sekarang?

| Foto | File fisik | Dipakai di kode |
| --- | --- | --- |
| Background hero beranda | `public/images/background.jpeg` | `src/app/page.tsx:23` |
| Logo header (navbar atas) | `public/images/logoterang.jpeg` | `src/components/logo.tsx:17` |
| Logo footer | `public/images/logosekolah.jpeg` | `src/components/logo.tsx:16` |

## 4. Cara ganti foto (resep cepat)

### A. Ganti foto hero / logo (paling gampang)

Cukup timpa file-nya, nama harus sama.

- Ganti `background.jpeg` → simpan ulang sebagai `background.jpeg` (jpg).
- Ganti `logoterang.jpeg` / `logosekolah.jpeg` → timpa dengan nama sama.
- Refresh browser. Selesai, tanpa ubah kode.

### B. Kalau nama file baru

Ubah path-nya:

- Hero: `src/app/page.tsx` baris 23 → `src="/images/nama-baru.jpg"`
- Logo: `src/components/logo.tsx` baris 14–17 → sesuaikan path.

### C. Ganti teks/data

- Berita, galeri, jurusan, profil → `src/lib/content.ts`
- Nama sekolah, alamat, kontak, video → `src/lib/site.ts`

## 5. Soal GALERI & BERITA

Foto galeri dan berita **belum memakai file gambar**. Saat ini masih berupa
gradien warna + ikon (placeholder), bukan foto asli.

Buktinya:

- `GalleryItem` hanya punya `id, title, category, tone` (`content.ts:218`)
- `NewsPost` hanya punya `tone` (`content.ts:100`)
- `gallery-grid.tsx` dan `news-card.tsx` menggambar gradien, bukan `<Image>`

Untuk menampilkan foto asli di galeri/berita perlu menambah fitur:

1. Tambah `image?: string` di `GalleryItem` & `NewsPost` (`content.ts`).
2. Simpan foto ke `public/images/galeri/` dan `public/images/berita/`.
3. Isi field `image` per item di `content.ts`.
4. Ubah `gallery-grid.tsx` & `news-card.tsx` memakai `<Image fill>` dengan
   fallback gradien bila `image` kosong.
5. Sesuaikan hero detail berita `src/app/berita/[slug]/page.tsx` bila perlu.

## 6. Aturan praktis

- Nama file huruf kecil, pakai tanda strip, tanpa spasi: `foto-upacara.jpg`.
- Format disarankan `.webp` atau `.jpg`; ukuran wajar (< 500 KB).
- Path di kode case-sensitive (`background.jpeg` ≠ `Background.jpeg`).
- Folder `public/` otomatis menjadi root URL:
  `public/images/a.jpg` → `/images/a.jpg`.
- Untuk produksi jalankan `npm run build`, hasilnya ada di `out/`.

## 7. Perintah npm

- `npm run dev` — server development di http://localhost:3000
- `npm run build` — build statis ke folder `out/`
- `npm run lint` — cek lint
- `npx tsc --noEmit` — cek tipe TypeScript

Catatan: `npm start` tidak berfungsi pada konfigurasi static export ini.
