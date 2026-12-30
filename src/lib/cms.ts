import raw from "./cms-snapshot.ts";
import type { GalleryItem, NewsPost, StaffMember } from "./content.ts";
import type { SiteSettings } from "./site.ts";

export type CmsSnapshot = {
  news: NewsPost[] | null;
  gallery: GalleryItem[] | null;
  staff: StaffMember[] | null;
  site: Partial<SiteSettings> | null;
};

export const cms = raw as unknown as CmsSnapshot;
