import fs from "node:fs";
import path from "node:path";
import { staff, type StaffMember } from "./content";

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function loadStaffImages() {
  const dir = path.join(process.cwd(), "public", "images", "guru");
  const images = new Map<string, string>();

  try {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;

      const ext = path.extname(entry.name).toLowerCase();
      if (!imageExtensions.has(ext)) continue;

      const key = slugify(path.basename(entry.name, ext));
      images.set(key, `/images/guru/${entry.name}`);
    }
  } catch {
    return images;
  }

  return images;
}

export function getStaffWithImages(): StaffMember[] {
  const staffImages = loadStaffImages();

  return staff.map((member) => ({
    ...member,
    image: member.image ?? staffImages.get(slugify(member.name)),
  }));
}
