import fs from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";

try {
  process.loadEnvFile();
} catch {}

const projectId =
  process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset =
  process.env.SANITY_DATASET ||
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  "production";
const token =
  process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Butuh SANITY_PROJECT_ID dan SANITY_WRITE_TOKEN di file .env untuk seed.",
  );
  process.exit(1);
}

const { news, gallery, staff } = await import("../src/lib/content.ts");
const { site } = await import("../src/lib/site.ts");

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-12-01",
  token,
  useCdn: false,
});

const uploadedAssets = new Map();

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function toSanityImage(imagePath, alt) {
  if (!imagePath || !imagePath.startsWith("/")) return undefined;
  if (uploadedAssets.has(imagePath)) return uploadedAssets.get(imagePath);

  const filePath = path.join(
    process.cwd(),
    "public",
    imagePath.replace(/^\/+/, ""),
  );
  if (!fs.existsSync(filePath)) {
    console.warn(`[seed] Foto tidak ditemukan: ${imagePath}`);
    return undefined;
  }

  const asset = await client.assets.upload(
    "image",
    fs.createReadStream(filePath),
    { filename: path.basename(filePath) },
  );
  const image = {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
    alt: alt ?? "",
  };
  uploadedAssets.set(imagePath, image);
  return image;
}

for (const [index, post] of news.entries()) {
  await client.createOrReplace({
    _id: `newsPost-${post.slug}`,
    _type: "newsPost",
    title: post.title,
    slug: { _type: "slug", current: post.slug },
    excerpt: post.excerpt,
    date: post.date,
    category: post.category,
    author: post.author,
    tone: post.tone,
    image: await toSanityImage(post.image, post.title),
    content: post.content,
    order: index,
  });
}
console.log(`[seed] ${news.length} berita tersimpan.`);

for (const [index, item] of gallery.entries()) {
  await client.createOrReplace({
    _id: `galleryItem-${item.id}`,
    _type: "galleryItem",
    title: item.title,
    id: { _type: "slug", current: item.id },
    category: item.category,
    tone: item.tone,
    image: await toSanityImage(item.image, item.title),
    order: index,
  });
}
console.log(`[seed] ${gallery.length} foto galeri tersimpan.`);

for (const [index, member] of staff.entries()) {
  await client.createOrReplace({
    _id: `staffMember-${slugify(member.name)}-${index}`,
    _type: "staffMember",
    name: member.name,
    role: member.role,
    image: await toSanityImage(member.image, member.name),
    order: index,
  });
}
console.log(`[seed] ${staff.length} data guru & karyawan tersimpan.`);

const coordinatesMatch = site.mapsUrl.match(/[?&]q=([^&]+)/);
const mapCoordinates = coordinatesMatch
  ? decodeURIComponent(coordinatesMatch[1])
  : undefined;

await client.createOrReplace({
  _id: "siteSettings-main",
  _type: "siteSettings",
  name: site.name,
  legalName: site.legalName,
  shortName: site.shortName,
  tagline: site.tagline,
  description: site.description,
  url: site.url,
  npsn: site.npsn,
  accreditation: site.accreditation,
  foundedYear: site.foundedYear,
  address: site.address,
  contact: site.contact,
  social: site.social,
  mapCoordinates,
  profileVideoEmbedUrl: site.profileVideoEmbedUrl,
});
console.log("[seed] Info sekolah & kontak tersimpan.");
