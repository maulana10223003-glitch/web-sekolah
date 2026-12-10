import Image from "next/image";
import Link from "next/link";
import type { NewsPost } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { toneGradient } from "@/lib/tones";
import { Icon } from "./icons";

export function NewsCard({
  post,
  featured = false,
}: {
  post: NewsPost;
  featured?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5">
      <Link href={`/berita/${post.slug}`} className="flex h-full flex-col">
        <div
          className={`relative overflow-hidden ${
            featured ? "aspect-[16/9]" : "aspect-[16/10]"
          } ${post.image ? "bg-slate-900" : `bg-gradient-to-br ${toneGradient[post.tone]}`}`}
        >
          {post.image ? (
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes={featured ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <>
              <div
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 15%, white 0, transparent 45%), radial-gradient(circle at 80% 90%, black 0, transparent 50%)",
                }}
              />
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <Icon
                name="book"
                className="absolute -bottom-4 -right-3 h-28 w-28 text-white/15"
                strokeWidth={1.2}
              />
            </>
          )}
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm">
            {post.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="calendar" className="h-3.5 w-3.5" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="text-slate-300">&bull;</span>
            <span>{post.author}</span>
          </div>

          <h3
            className={`mt-3 font-semibold tracking-tight text-slate-900 transition group-hover:text-brand-700 ${
              featured ? "text-xl sm:text-2xl" : "text-lg"
            }`}
          >
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
            {post.excerpt}
          </p>

          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand-700">
            Baca selengkapnya
            <Icon
              name="arrowRight"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
