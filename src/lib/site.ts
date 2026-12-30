import { cms } from "./cms.ts";

export type SiteSettings = {
  name: string;
  legalName: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  npsn: string;
  accreditation: string;
  foundedYear: number;
  address: {
    street: string;
    village: string;
    district: string;
    regency: string;
    province: string;
    postalCode: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    email: string;
    hours: string;
  };
  social: {
    facebook: string;
    instagram: string;
    youtube: string;
  };
  mapCoordinates: string;
  mapEmbedUrl: string;
  mapsUrl: string;
  profileVideoEmbedUrl: string;
};

const mapCoordinates = "-7.216443,107.857592";

const baseSite: SiteSettings = {
  name: "SMK Al Amin",
  legalName: "SMKS Al Amin Samarang",
  shortName: "SMK Al Amin",
  tagline: "Mencetak Generasi Kompeten, Berkarakter, dan Siap Kerja",
  description:
    "SMK Al Amin Samarang, Kabupaten Garut. Sekolah menengah kejuruan dengan program keahlian perikanan, teknologi, dan akuntansi yang berfokus pada kompetensi dan karakter.",
  url: "https://www.smkalaminsamarang.sch.id",
  npsn: "20255285",
  accreditation: "B",
  foundedYear: 2009,
  address: {
    street: "Jl. Bongkor, Cinta Rakyat",
    village: "Cintarakyat",
    district: "Samarang",
    regency: "Kabupaten Garut",
    province: "Jawa Barat",
    postalCode: "44161",
  },
  contact: {
    phone: "082116319609",
    phoneDisplay: "0821-1631-9609",
    whatsapp: "6282116319609",
    email: "alaminulabror@gmail.com",
    hours: "Senin – Sabtu, 07.00 – 15.00 WIB",
  },
  social: {
    facebook: "https://facebook.com/588356915017346",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  mapCoordinates,
  mapEmbedUrl: `https://www.google.com/maps?q=${mapCoordinates}&z=15&output=embed`,
  mapsUrl: `https://www.google.com/maps?q=${mapCoordinates}&z=15`,
  profileVideoEmbedUrl: "https://www.youtube.com/embed/IKq5sFMxCO8",
};

function mergeSite(
  base: SiteSettings,
  override: Partial<SiteSettings> | null,
): SiteSettings {
  if (!override) return base;

  const coordinates = override.mapCoordinates || base.mapCoordinates;

  return {
    ...base,
    ...override,
    address: { ...base.address, ...override.address },
    contact: { ...base.contact, ...override.contact },
    social: { ...base.social, ...override.social },
    mapCoordinates: coordinates,
    mapEmbedUrl: `https://www.google.com/maps?q=${coordinates}&z=15&output=embed`,
    mapsUrl: `https://www.google.com/maps?q=${coordinates}&z=15`,
  };
}

export const site: SiteSettings = mergeSite(baseSite, cms.site);

export const fullAddress = [
  site.address.street,
  site.address.village,
  `${site.address.district}, ${site.address.regency}`,
  `${site.address.province} ${site.address.postalCode}`,
].join(", ");

export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/jurusan", label: "Program Keahlian" },
  { href: "/berita", label: "Berita" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];
