"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { StaffMember } from "@/lib/content";
import { Icon } from "./icons";

const fallbackGradients = [
  "from-emerald-500 via-teal-600 to-emerald-900",
  "from-sky-500 via-cyan-600 to-blue-900",
  "from-amber-400 via-orange-500 to-rose-700",
  "from-rose-500 via-pink-600 to-purple-800",
  "from-slate-500 via-slate-700 to-slate-900",
  "from-lime-500 via-green-600 to-emerald-900",
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function StaffCard({
  member,
  index,
}: {
  member: StaffMember;
  index: number;
}) {
  const gradient = fallbackGradients[index % fallbackGradients.length];

  return (
    <article className="group relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-900 to-emerald-950 shadow-[0_30px_60px_-30px_rgba(2,44,34,0.55)] ring-1 ring-slate-900/5 lg:flex lg:aspect-auto lg:h-[460px] lg:items-stretch">
      <div className="relative aspect-[3/4] w-full overflow-hidden lg:aspect-auto lg:h-full lg:w-[360px] lg:shrink-0">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(max-width: 1024px) 100vw, 360px"
            className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${gradient}`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 25% 18%, white 0, transparent 45%), radial-gradient(circle at 80% 90%, black 0, transparent 50%)",
              }}
            />
            <span className="relative text-6xl font-bold tracking-wide text-white/90 sm:text-7xl">
              {initials(member.name)}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:hidden">
          <p className="inline-flex max-w-full items-center rounded-full bg-brand-500/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-50 ring-1 ring-brand-200/25 backdrop-blur sm:text-[11px]">
            {member.role}
          </p>
          <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            {member.name}
          </h3>
        </div>
      </div>

      <div className="relative hidden flex-1 flex-col justify-center gap-5 px-10 lg:flex xl:px-14">
        <Icon
          name="quote"
          className="pointer-events-none absolute right-8 top-8 h-20 w-20 text-white/10"
          strokeWidth={1.1}
        />
        <p className="inline-flex w-fit max-w-full items-center rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-100 ring-1 ring-white/15">
          {member.role}
        </p>
        <h3 className="text-4xl font-bold leading-tight tracking-tight text-white">
          {member.name}
        </h3>
        <span className="h-px w-16 bg-white/25" />
        <p className="max-w-sm text-sm leading-relaxed text-brand-100/75">
          Bagian dari tenaga pendidik dan kependidikan SMK Al Amin Samarang.
        </p>
      </div>
    </article>
  );
}

export function StaffCarousel({ members }: { members: StaffMember[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.clientWidth;
    if (width > 0) {
      setActive(
        Math.max(0, Math.min(members.length - 1, Math.round(track.scrollLeft / width))),
      );
    }
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
  }, [members.length]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(members.length - 1, index));
      track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
    },
    [members.length],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  if (members.length === 0) return null;

  return (
    <div className="relative mx-auto mt-10 max-w-md lg:max-w-4xl">
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {members.map((member, index) => (
          <div key={`${member.name}-${index}`} className="w-full shrink-0 snap-start">
            <StaffCard member={member} index={index} />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollToIndex(active - 1)}
        disabled={atStart}
        aria-label="Sebelumnya"
        className="absolute left-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/85 text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur transition hover:border-brand-300 hover:text-brand-700 disabled:pointer-events-none disabled:opacity-0 sm:-left-5"
      >
        <Icon name="arrowLeft" className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => scrollToIndex(active + 1)}
        disabled={atEnd}
        aria-label="Berikutnya"
        className="absolute right-2 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/85 text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur transition hover:border-brand-300 hover:text-brand-700 disabled:pointer-events-none disabled:opacity-0 sm:-right-5"
      >
        <Icon name="arrowRight" className="h-4 w-4" />
      </button>

      <div className="mt-6 flex items-center justify-center gap-2">
        {members.map((member, index) => {
          const isActive = index === active;
          return (
            <button
              key={`${member.name}-dot-${index}`}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Tampilkan ${member.name}`}
              aria-current={isActive}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isActive ? "w-8 bg-brand-700" : "w-3 bg-slate-300 hover:bg-brand-400"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
