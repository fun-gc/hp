"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { PlayLink, Screen, WorkTags } from "./WorkMedia";

/**
 * トップの作品(狭い画面)。新しい順に、細い線で区切って 1 つずつ並べる。年度では区切らず、
 * 上に貼り付く年度の帯で、いま読んでいる作品の年度を大きく見せる。年度を押すと、その年度の最初の作品へ移る。
 * 広い画面では、代わりに WorkTiles を出す。
 * 画像、題名、ボタンは、パネルから飛び出した走者の足場になる(PageRun.tsx)。帯は画面の中で動くので足場にしない
 */
export function WorkTimeline({ works, className = "" }: { works: Work[]; className?: string }) {
  const list = useRef<HTMLUListElement>(null);
  const years = [...new Set(works.map(workFiscalYear))];
  const [current, setCurrent] = useState(years[0]);

  useEffect(() => {
    const items = [...list.current!.children] as HTMLElement[];
    if (!items.length) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      // 画面の上から 4 割の線にかかっている作品を、いま読んでいる作品とみなす
      const line = window.innerHeight * 0.4;
      const reading = items.filter((el) => el.getBoundingClientRect().top <= line).at(-1) ?? items[0];
      setCurrent(Number(reading.dataset.year));
    };
    const kick = () => {
      raf ||= requestAnimationFrame(read);
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [works]);

  const jump = (year: number) => list.current!.querySelector(`[data-year="${year}"]`)!.scrollIntoView();

  return (
    <div className={className}>
      <nav aria-label="作品の年度" className="sticky top-(--header) z-20 -mx-5 overflow-x-auto border-b border-ink bg-(--dusk) px-5 sm:-mx-8 sm:px-8">
        <ul className="-ml-2 flex w-max items-center gap-1">
          {years.map((y) => {
            const on = y === current;
            return (
              <li key={y}>
                <button
                  type="button"
                  onClick={() => jump(y)}
                  aria-current={on || undefined}
                  aria-label={`${y}年度の作品へ移る`}
                  className={`flex h-13 cursor-pointer items-center px-2 font-poster font-light lining-nums tabular-nums tracking-tight transition-[font-size,color] duration-300 ${
                    on ? "text-4xl text-ink" : "text-lg text-muted"
                  }`}
                >
                  {y}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <ul ref={list}>
        {works.map((w) => (
          <li
            key={w.slug}
            data-year={workFiscalYear(w)}
            className="grid scroll-mt-[calc(var(--header)+3.25rem)] gap-4 border-b border-ink/30 py-7 last:border-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:gap-7"
          >
            <Screen work={w} ledge className="self-start transition-shadow duration-200" />
            <div className="flex flex-col items-start gap-3">
              <WorkTags work={w} />
              <h3 data-ledge className="text-xl font-extrabold leading-snug">
                <Link href={`/works/#${w.slug}`} className="hover:bg-fun-yellow hover:text-on-yellow">
                  {w.title}
                </Link>
              </h3>
              <p className="text-sm text-muted">{w.authors.join(" / ")}</p>
              {w.body && <p className="line-clamp-3 text-[15px] leading-relaxed">{w.body}</p>}
              <PlayLink work={w} ledge className="mt-1" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
