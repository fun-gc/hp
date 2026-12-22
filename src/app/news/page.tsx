import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/Heading";
import { Arrow } from "@/components/Poster";
import { getNews } from "@/lib/content";
import { fullDate } from "@/lib/date";

export const metadata: Metadata = { title: "お知らせ" };

export default function NewsPage() {
  const news = getNews();
  return (
    <>
      <PageHeading en="NEWS" />
      <div className="wrap py-16 sm:py-20">
        <ul className="max-w-5xl border-t border-ink">
          {news.map((n) => (
            <li key={n.slug} className="border-b border-ink/25">
              <Link href={`/news/${n.slug}/`} className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline">
                <span className="text-[15px] tabular-nums text-muted">{fullDate(n.date)}</span>
                <span className="space-y-1.5">
                  <span className="block text-xl font-extrabold leading-snug">
                    <span className="group-hover:bg-fun-yellow">{n.title}</span>
                  </span>
                  <span className="block text-[15px] leading-relaxed text-ink-2">{n.excerpt}…</span>
                </span>
                <Arrow className="hidden size-5 self-center sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
