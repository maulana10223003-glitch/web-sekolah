import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

try {
  process.loadEnvFile();
} catch {}

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID;
const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  process.env.SANITY_DATASET ||
  "production";

const outputPath = path.join(process.cwd(), "src", "lib", "cms-snapshot.ts");

const emptySnapshot = {
  news: null,
  gallery: null,
  staff: null,
  site: null,
};

function writeSnapshot(snapshot) {
  fs.writeFileSync(
    outputPath,
    `const snapshot = ${JSON.stringify(snapshot, null, 2)};\n\nexport default snapshot;\n`,
    "utf8",
  );
}

if (!projectId) {
  writeSnapshot(emptySnapshot);
  console.log("[sanity] Belum dikonfigurasi, memakai konten bawaan.");
  process.exit(0);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-12-01",
  useCdn: false,
});

const [news, gallery, staff, site] = await Promise.all([
  client.fetch(`*[_type == "newsPost"] | order(date desc) {
    "slug": slug.current,
    title,
    excerpt,
    date,
    category,
    author,
    tone,
    "image": image.asset->url,
    content
  }`),
  client.fetch(`*[_type == "galleryItem"] | order(order asc, _createdAt asc) {
    "id": id.current,
    title,
    category,
    tone,
    "image": image.asset->url
  }`),
  client.fetch(`*[_type == "staffMember"] | order(order asc, name asc) {
    name,
    role,
    "image": image.asset->url
  }`),
  client.fetch(`*[_type == "siteSettings"][0] {
    name,
    legalName,
    shortName,
    tagline,
    description,
    url,
    npsn,
    accreditation,
    foundedYear,
    address,
    contact,
    social,
    mapCoordinates,
    profileVideoEmbedUrl
  }`),
]);

const snapshot = {
  news: Array.isArray(news)
    ? news
        .filter((post) => post.slug && post.title)
        .map((post) => ({
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt ?? "",
          date: post.date ?? "",
          category: post.category ?? "Kegiatan",
          author: post.author ?? "Humas Sekolah",
          tone: post.tone ?? "emerald",
          image: post.image ?? undefined,
          content: Array.isArray(post.content)
            ? post.content.filter(Boolean)
            : [],
        }))
    : null,
  gallery: Array.isArray(gallery)
    ? gallery
        .filter((item) => item.id && item.title)
        .map((item) => ({
          id: item.id,
          title: item.title,
          category: item.category ?? "Kegiatan",
          tone: item.tone ?? "emerald",
          image: item.image ?? undefined,
        }))
    : null,
  staff: Array.isArray(staff)
    ? staff
        .filter((member) => member.name && member.role)
        .map((member) => ({
          name: member.name,
          role: member.role,
          image: member.image ?? undefined,
        }))
    : null,
  site: site ?? null,
};

writeSnapshot(snapshot);
console.log(
  `[sanity] Sinkron selesai: ${snapshot.news?.length ?? 0} berita, ${snapshot.gallery?.length ?? 0} galeri, ${snapshot.staff?.length ?? 0} guru.`,
);
