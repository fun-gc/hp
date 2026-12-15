import type { Metadata } from "next";
import { PageHeading } from "@/components/Heading";
import { Annot } from "@/components/Poster";
import { WorkCard } from "@/components/WorkCard";
import { getWorks } from "@/lib/content";
import { workFiscalYear } from "@/lib/work";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  const works = getWorks();
  // 年度(4 月始まり)ごとに区切る。イベント名は各カードに出る。
  // getWorks は新しい順に並んでいるので、同じ年度の作品は続けて現れる
  const groups = new Map<number, typeof works>();
  for (const w of works) {
    const key = workFiscalYear(w);
    groups.set(key, [...(groups.get(key) ?? []), w]);
  }

  return (
    <>
      <PageHeading en="WORKS" />
      <div className="wrap space-y-20 py-16 sm:py-20">
        {[...groups.entries()].map(([year, items]) => (
          <section key={year}>
            <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink pb-3">
              <h2 className="text-2xl font-extrabold">{year}年度</h2>
              <Annot className="ml-auto text-muted">{String(items.length).padStart(2, "0")} WORKS</Annot>
            </div>
            <div className="steps grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((w) => (
                <WorkCard key={w.slug} work={w} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
