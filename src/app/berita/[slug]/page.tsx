import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { Icon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { formatDate } from "@/lib/format";
import { getPost, getRelatedPosts, news } from "@/lib/content";
import { toneGradient } from "@/lib/tones";

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
    },
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post.slug, 3);

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        crumbs={[{ label: "Berita", href: "/berita" }, { label: post.category }]}
      />

      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <article>
            <div
              className={`relative aspect-[16/9] overflow-hidden rounded-3xl shadow-sm ${
                post.image ? "bg-slate-900" : `bg-gradient-to-br ${toneGradient[post.tone]}`
              }`}
            >
              {post.image ? (
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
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
                  <Icon
                    name="book"
                    className="absolute -bottom-6 right-4 h-40 w-40 text-white/15"
                    strokeWidth={1.1}
                  />
                </>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="calendar" className="h-4 w-4" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="users" className="h-4 w-4" />
                {post.author}
              </span>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {post.category}
              </span>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              {post.content.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed"
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <Link
                href="/berita"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
              >
                <Icon name="arrowLeft" className="h-4 w-4" />
                Kembali ke daftar berita
              </Link>
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                Detail Artikel
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Kategori</dt>
                  <dd className="font-semibold text-slate-900">{post.category}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Tanggal</dt>
                  <dd className="font-semibold text-slate-900">{formatDate(post.date)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-500">Penulis</dt>
                  <dd className="font-semibold text-slate-900">{post.author}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                Berita Lainnya
              </h2>
              <ul className="mt-4 divide-y divide-slate-100">
                {related.map((item) => (
                  <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link href={`/berita/${item.slug}`} className="group block">
                      <p className="text-xs text-slate-500">{formatDate(item.date)}</p>
                      <p className="mt-1 text-sm font-semibold leading-snug text-slate-900 transition group-hover:text-brand-700">
                        {item.title}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
