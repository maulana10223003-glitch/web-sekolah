import { defineField, defineType } from "sanity";

export const newsPost = defineType({
  name: "newsPost",
  title: "Berita & Kegiatan",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul Berita",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Alamat Halaman (otomatis)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Ringkasan Singkat",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: "date",
      title: "Tanggal",
      type: "date",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: ["Kegiatan", "Prestasi", "PPDB", "Pengumuman"],
      },
      initialValue: "Kegiatan",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Penulis",
      type: "string",
      initialValue: "Humas Sekolah",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tone",
      title: "Warna Kartu",
      type: "string",
      options: {
        list: ["emerald", "ocean", "amber", "sunset", "slate", "forest"],
        layout: "radio",
      },
      initialValue: "emerald",
    }),
    defineField({
      name: "image",
      title: "Foto Utama (tarik & lepas di sini)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Keterangan Foto",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "content",
      title: "Isi Berita",
      description: "Satu paragraf per kotak. Tambah paragraf baru dengan tombol +.",
      type: "array",
      of: [{ type: "text", rows: 6 }],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  orderings: [
    {
      title: "Terbaru",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "date", media: "image" },
  },
});
