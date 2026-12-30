import { defineField, defineType } from "sanity";

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Galeri Foto",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Judul Foto",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "id",
      title: "ID (otomatis dari judul)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      initialValue: "Kegiatan",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tone",
      title: "Warna Latar Cadangan",
      type: "string",
      options: {
        list: ["emerald", "ocean", "amber", "sunset", "slate", "forest"],
        layout: "radio",
      },
      initialValue: "emerald",
    }),
    defineField({
      name: "image",
      title: "Foto (tarik & lepas di sini)",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Keterangan Foto",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "order",
      title: "Urutan",
      description: "Angka lebih kecil tampil lebih dulu.",
      type: "number",
      initialValue: 100,
    }),
  ],
  orderings: [
    {
      title: "Urutan Tampil",
      name: "orderAsc",
      by: [
        { field: "order", direction: "asc" },
        { field: "_createdAt", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "image" },
  },
});
