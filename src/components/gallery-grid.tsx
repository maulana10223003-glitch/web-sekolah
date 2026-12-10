import Image from "next/image";
import { gallery, type GalleryItem } from "@/lib/content";
import { toneGradient } from "@/lib/tones";
import { Icon } from "./icons";

export function GalleryGrid({ items = gallery }: { items?: GalleryItem[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <figure
          key={item.id}
          className="group relative overflow-hidden rounded-3xl bg-slate-900 shadow-sm ring-1 ring-slate-900/5"
        >
          <div className="relative aspect-[4/3]">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <>
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${toneGradient[item.tone]} transition-transform duration-500 group-hover:scale-105`}
                />
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 25% 20%, white 0, transparent 45%), radial-gradient(circle at 80% 80%, black 0, transparent 50%)",
                  }}
                />
                <Icon
                  name="image"
                  className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-white/30"
                  strokeWidth={1.2}
                />
              </>
            )}
          </div>
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 pt-12">
            <p className="text-xs font-medium uppercase tracking-wide text-white/70">
              {item.category}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{item.title}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
