import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNews } from "@/lib/content";
import { fullDate } from "@/lib/date";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNews().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getNews().find((n) => n.slug === slug);
  return { title: item?.title, description: item?.excerpt };
}

export default async function NewsArticle({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const item = getNews().find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <header className="mb-10 border-b border-ink pb-8">
        <p className="font-bold text-muted">
          お知らせ<span className="ml-4 font-normal tabular-nums">{fullDate(item.date)}</span>
        </p>
        <h1 className="mt-4 text-3xl font-extrabold leading-snug sm:text-4xl">{item.title}</h1>
      </header>
      {/* 本文は content/news の Markdown をビルド時に HTML にしたもの(リポジトリ内の文章だけを表示する) */}
      <div className="prose-fun" dangerouslySetInnerHTML={{ __html: item.html }} />
      <Link href="/news/" className="hit relative mt-14 inline-block font-bold underline underline-offset-4 hover:bg-fun-yellow">
        ← お知らせの一覧へ
      </Link>
    </article>
  );
}
