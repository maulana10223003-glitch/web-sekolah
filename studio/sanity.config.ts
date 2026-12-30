import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

const projectId =
  process.env.SANITY_STUDIO_PROJECT_ID ??
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ??
  "";

const dataset =
  process.env.SANITY_STUDIO_DATASET ??
  process.env.NEXT_PUBLIC_SANITY_DATASET ??
  "production";

export default defineConfig({
  name: "smk-al-amin",
  title: "Admin SMK Al Amin",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Konten Sekolah")
          .items([
            S.documentTypeListItem("newsPost").title("Berita & Kegiatan"),
            S.documentTypeListItem("galleryItem").title("Galeri Foto"),
            S.documentTypeListItem("staffMember").title("Guru & Karyawan"),
            S.divider(),
            S.documentListItem()
              .id("siteSettings-main")
              .schemaType("siteSettings")
              .title("Info Sekolah & Kontak"),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
  },
});
