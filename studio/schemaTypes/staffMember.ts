import { defineField, defineType } from "sanity";

export const staffMember = defineType({
  name: "staffMember",
  title: "Guru & Karyawan",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nama Lengkap",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Jabatan",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Foto (tarik & lepas di sini)",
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
        { field: "name", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "image" },
  },
});
