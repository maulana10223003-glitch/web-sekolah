"use client";

import Image from "next/image";
import { useState } from "react";
import { gallery, type GalleryItem } from "@/lib/content";
import { toneGradient } from "@/lib/tones";
import { Icon } from "./icons";

function GalleryArt({ item, sizes }: { item: GalleryItem; sizes: string }) {
  return (
    <>
      {item.image ? (
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes={sizes}
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <>
          <div
            className={`absolute inset-0 bg-gradient-to-br ${toneGradient[item.tone]} transition duration-700 ease-out group-hover:scale-105`}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 20%, white 0, transparent 45%), radial-gradient(circle at 80% 80%, black 0, transparent 50%)",
            }}
          />
        </>
      )}
    </>
  );
}

export function GalleryShowcase({ items = gallery.slice(0, 4) }: { items?: GalleryItem[] }) {
  const [active, setActive] = useState(0);

  if (items.length === 0) return null;

  const current = items[Math.min(active, items.length - 1)];

  return (
    <div className="mt-10 grid gap-4 lg:grid-cols-[1.7fr_1fr] lg:gap-5">
      <figure className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-slate-900 shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/5 lg:aspect-auto lg:h-[440px]">
        <GalleryArt item={current} sizes="(max-width: 1024px) 100vw, 60vw" />
        <Icon
          name="image"
          className="absolute right-5 top-5 h-5 w-5 text-white/40"
          strokeWidth={1.4}
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 pt-16 sm:p-8">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85 ring-1 ring-white/20 backdrop-blur">
            {current.category}
          </span>
          <h3 className="mt-3 max-w-lg text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
            {current.title}
          </h3>
        </figcaption>
      </figure>

      <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:h-[440px] lg:grid-cols-2 lg:grid-rows-2 lg:gap-4 lg:overflow-visible lg:pb-0">
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={isActive}
              aria-label={`Tampilkan ${item.title}`}
              className={`group relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-900 transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:w-28 lg:aspect-auto lg:w-auto ${
                isActive ? "ring-2 ring-brand-500" : "ring-1 ring-slate-900/5 hover:opacity-95"
              }`}
            >
              <GalleryArt item={item} sizes="120px" />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition ${
                  isActive ? "opacity-100" : "opacity-80"
                }`}
              />
              <span className="absolute inset-x-0 bottom-0 line-clamp-2 p-2.5 text-left text-[11px] font-semibold leading-tight text-white">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
