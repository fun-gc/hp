import Link from "next/link";
import type { CSSProperties } from "react";
import { Cube } from "@/components/Cube";
import { SectionHead } from "@/components/Heading";
import { HomeHero } from "@/components/HomeHero";
import { NightStage } from "@/components/NightStage";
import { Annot, ArrowLine, Crosshair, DotGrid, Slashes, Tri } from "@/components/Poster";
import { Poster } from "@/components/WorkCard";
import { getMemberCount, getNews, getSchedule, getWorks } from "@/lib/content";
import { upcomingEvents } from "@/lib/date";
import { eventKindEn, monthsEn } from "@/lib/en";
import { workPoster } from "@/lib/work";

const pad2 = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  const news = getNews().slice(0, 3);
  const allWorks = getWorks();
  const works = allWorks.filter((w) => workPoster(w)).slice(0, 4);
  const upcomingAll = upcomingEvents(getSchedule());
  const upcoming = upcomingAll.slice(0, 3);

  return (
    <>
      <HomeHero works={allWorks.length} members={getMemberCount()} upcoming={upcomingAll.length} />

      {/* ---- 作品。建物の箱のように、1 段ずつ下げて並べる ----
          data-ledge は、パネルから飛び出した走者が乗れる足場(PageRun.tsx)。下の HOW TO JOIN がゴール */}
      <section className="wrap relative pb-20 pt-20 lg:pb-44" aria-labelledby="home-works">
        <SectionHead ja="作品" en="WORKS" href="/works/" linkLabel="ALL WORKS" id="home-works" />
        <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7">
          {works.map((w, i) => (
            <li key={w.slug} className="lg:translate-y-[calc(var(--step)*2.4rem)]" style={{ "--step": i } as CSSProperties}>
              <Link href="/works/" className="group block">
                <Annot className="flex justify-between text-muted">
                  <span>No.{pad2(i + 1)}</span>
                  <span>{w.year}</span>
                </Annot>
                <div data-ledge="card" className="relative mt-2 aspect-video overflow-hidden bg-ink transition-shadow duration-200 group-hover:shadow-[7px_7px_0_var(--color-fun-yellow)]">
                  <Poster src={workPoster(w)!} contain={Boolean(w.thumbnail)} />
                </div>
                <p data-ledge className="mt-3 border-t border-ink pt-2 font-bold leading-snug">
                  <span className="group-hover:bg-fun-yellow">{w.title}</span>
                </p>
                <p className="mt-1 font-mono text-[13px] text-muted">↳ {w.event ?? w.year}</p>
              </Link>
            </li>
          ))}
        </ul>
        {/* 段の先に置く斜線(広い画面)。パネルから飛び出した走者の足場も兼ねる */}
        <div data-ledge className="pointer-events-none absolute bottom-16 left-8 hidden text-ink lg:block" aria-hidden="true">
          <Slashes count={6} />
        </div>
      </section>

      {/* ---- 予定とお知らせ ---- */}
      <section className="border-y border-ink/70 bg-paper-2">
        <div className="wrap relative grid gap-16 py-20 lg:grid-cols-2 lg:gap-20">
          <div className="pointer-events-none absolute right-8 top-6 hidden items-center gap-4 text-ink lg:flex" aria-hidden="true">
            <DotGrid cols={10} rows={3} className="opacity-50" />
            <Crosshair className="size-5" />
          </div>
          <div>
            <SectionHead ja="予定" en="SCHEDULE" href="/course/#schedule" linkLabel="CALENDAR" />
            {upcoming.length === 0 ? (
              <div data-ledge className="corner-ticks flex flex-col items-center gap-4 px-4 py-10 text-center">
                <Cube color="yellow" className="size-8" />
                <p className="text-sm leading-relaxed text-muted">
                  次の講座やイベントは準備中です。
                  <br />
                  決まりしだい、Discord とこのページでお知らせします。
                </p>
                <Link href="/course/" className="hit press relative px-1 text-[13px] font-medium underline underline-offset-4 hover:bg-fun-yellow">
                  講座の内容を見る
                </Link>
              </div>
            ) : (
              <ul className="border-t border-ink">
                {upcoming.map((e, i) => (
                  <li key={i} data-ledge className="flex items-center gap-5 border-b border-ink/25 py-4">
                    <p className="w-16 shrink-0 text-center" aria-label={e.date}>
                      <span className="block font-poster text-4xl font-light leading-none tabular-nums lining-nums">{Number(e.date.slice(8))}</span>
                      <span className="font-mono text-xs tracking-[0.2em] text-muted">{monthsEn[Number(e.date.slice(5, 7)) - 1]}</span>
                    </p>
                    <p className="min-w-0 space-y-1">
                      <span className="inline-block bg-ink px-2 py-0.5 font-mono text-xs font-medium tracking-wider text-white">{eventKindEn[e.kind]}</span>
                      <span className="block font-bold">{e.title}</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <SectionHead ja="お知らせ" en="NEWS" href="/news/" linkLabel="ALL NEWS" />
            <ul className="border-t border-ink">
              {news.map((n) => (
                <li key={n.slug} data-ledge className="border-b border-ink/25">
                  <Link href={`/news/${n.slug}/`} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-5">
                    <span className="w-24 shrink-0 font-mono text-sm text-muted">{n.date.toISOString().slice(0, 10).replaceAll("-", ".")}</span>
                    <span className="font-bold">
                      <span className="group-hover:bg-fun-yellow">{n.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---- 部員募集。ヒーローと同じ建物の夜 ---- */}
      <NightStage labelledBy="home-join">
        <SectionHead ja="入部案内" en="JOIN US" invert id="home-join" />
        <p data-ledge className="max-w-md border-l border-white/60 pl-4 leading-relaxed text-white/85">
          見学はいつでも受け付けています。
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link
            href="/join/"
            data-ledge="goal"
            className="sweep group flex items-center gap-3 whitespace-nowrap px-6 py-3 font-mono text-sm font-medium tracking-[0.18em] text-ink [--sweep-from:var(--color-fun-yellow)] [--sweep-to:#fff]"
          >
            HOW TO JOIN
            <ArrowLine length="1.5rem" />
          </Link>
          <Tri className="size-4 text-fun-yellow" />
          <Annot className="text-white/60">
            visit anytime<span className="blink">_</span>
          </Annot>
        </div>
      </NightStage>
    </>
  );
}
