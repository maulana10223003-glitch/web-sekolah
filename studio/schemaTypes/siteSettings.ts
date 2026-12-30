import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Info Sekolah & Kontak",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nama Sekolah (singkat)",
      type: "string",
      initialValue: "SMK Al Amin",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "legalName",
      title: "Nama Resmi",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortName",
      title: "Nama Singkat",
      type: "string",
    }),
    defineField({
      name: "tagline",
      title: "Slogan",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Deskripsi Sekolah",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Alamat Website",
      type: "url",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "npsn",
      title: "NPSN",
      type: "string",
    }),
    defineField({
      name: "accreditation",
      title: "Akreditasi",
      type: "string",
    }),
    defineField({
      name: "foundedYear",
      title: "Tahun Berdiri",
      type: "number",
    }),
    defineField({
      name: "address",
      title: "Alamat",
      type: "object",
      fields: [
        defineField({ name: "street", title: "Jalan", type: "string" }),
        defineField({ name: "village", title: "Desa/Kelurahan", type: "string" }),
        defineField({ name: "district", title: "Kecamatan", type: "string" }),
        defineField({ name: "regency", title: "Kabupaten/Kota", type: "string" }),
        defineField({ name: "province", title: "Provinsi", type: "string" }),
        defineField({ name: "postalCode", title: "Kode Pos", type: "string" }),
      ],
    }),
    defineField({
      name: "contact",
      title: "Kontak",
      type: "object",
      fields: [
        defineField({ name: "phone", title: "Nomor Telepon (format angka)", type: "string" }),
        defineField({ name: "phoneDisplay", title: "Nomor Telepon (tampilan)", type: "string" }),
        defineField({ name: "whatsapp", title: "WhatsApp (62...)", type: "string" }),
        defineField({ name: "email", title: "Email", type: "string" }),
        defineField({ name: "hours", title: "Jam Layanan", type: "string" }),
      ],
    }),
    defineField({
      name: "social",
      title: "Media Sosial",
      type: "object",
      fields: [
        defineField({ name: "facebook", title: "Facebook", type: "url" }),
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "youtube", title: "YouTube", type: "url" }),
      ],
    }),
    defineField({
      name: "mapCoordinates",
      title: "Koordinat Google Maps",
      description: "Contoh: -7.216443,107.857592",
      type: "string",
    }),
    defineField({
      name: "profileVideoEmbedUrl",
      title: "Link Embed Video Profil",
      type: "url",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Info Sekolah & Kontak" }),
  },
});
