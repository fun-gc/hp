import Link from "next/link";
import { Cube } from "@/components/Cube";
import { Dusk } from "@/components/Dusk";
import { SectionHead } from "@/components/Heading";
import { HomeHero } from "@/components/HomeHero";
import { NightStage } from "@/components/NightStage";
import { Arrow } from "@/components/Poster";
import { WorkTiles } from "@/components/WorkTiles";
import { getMemberCount, getNews, getSchedule, getWorks } from "@/lib/content";
import { fullDate, monthDay, upcomingEvents } from "@/lib/date";
import { eventKindLabels } from "@/lib/schema";

export default function Home() {
  const news = getNews().slice(0, 3);
  const works = getWorks();
  const upcomingAll = upcomingEvents(getSchedule());
  const upcoming = upcomingAll.slice(0, 3);

  return (
    <>
      <HomeHero works={works.length} members={getMemberCount()} upcoming={upcomingAll.length} />

      {/* ここから夜の建物までは、読み進めるにつれて背景が暮れていく。
          data-ledge は、パネルから飛び出した走者が乗れる足場(PageRun.tsx)。下の「入部案内を見る」がゴール */}
      <Dusk>
        {/* ---- 作品 ---- */}
        <section className="wrap pt-20" aria-labelledby="home-works">
          <SectionHead ja="作品" en="WORKS" href="/works/" linkLabel="作品をすべて見る" id="home-works" />
          <WorkTiles works={works} />
        </section>

        {/* ---- 予定とお知らせ ---- */}
        <section>
          <div className="wrap grid grid-cols-1 gap-16 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
            <div>
              <SectionHead ja="予定" en="SCHEDULE" href="/course/#schedule" linkLabel="カレンダーを見る" />
              {upcoming.length === 0 ? (
                <div data-ledge className="flex flex-col items-center gap-4 border border-ink/30 px-4 py-10 text-center">
                  <Cube color="yellow" className="size-8" />
                  <p className="leading-relaxed text-muted">
                    次の講座やイベントはいま準備中です。
                    <br />
                    予定が決まったら、Discord とこのページでお知らせします。
                  </p>
                  <Link href="/course/" className="hit press relative px-1 text-[15px] font-bold underline underline-offset-4 hover:bg-fun-yellow hover:text-on-yellow">
                    講座の内容を見る
                  </Link>
                </div>
              ) : (
                <ul className="border-t border-ink">
                  {upcoming.map((e, i) => (
                    <li key={i} data-ledge className="flex items-center gap-5 border-b border-ink/25 py-4">
                      <p className="w-32 shrink-0 text-lg font-extrabold tabular-nums">{monthDay(e.date)}</p>
                      <p className="min-w-0 space-y-1">
                        <span className="inline-block bg-ink px-2 py-0.5 text-xs font-bold text-white">{eventKindLabels[e.kind]}</span>
                        <span className="block font-bold">{e.title}</span>
                        {(e.start || e.place) && (
                          <span className="block text-sm text-muted">{[e.start && `${e.start}〜${e.end ?? ""}`, e.place].filter(Boolean).join(" / ")}</span>
                        )}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <SectionHead ja="お知らせ" en="NEWS" href="/news/" linkLabel="お知らせをすべて見る" />
              <ul className="border-t border-ink">
                {news.map((n) => (
                  <li key={n.slug} data-ledge className="border-b border-ink/25">
                    <Link href={`/news/${n.slug}/`} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-5">
                      <span className="w-36 shrink-0 text-sm tabular-nums text-muted">{fullDate(n.date)}</span>
                      <span className="font-bold">
                        <span className="group-hover:bg-fun-yellow group-hover:text-on-yellow">{n.title}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Dusk>

      {/* ---- 部員募集。ヒーローと同じ建物の夜 ---- */}
      <NightStage labelledBy="home-join">
        <SectionHead ja="入部案内" en="JOIN US" invert id="home-join" />
        <p data-ledge className="max-w-md text-lg leading-relaxed text-white/90">
          見学はいつでも受け付けています。
        </p>
        <div className="mt-7 flex">
          <Link
            href="/join/"
            data-ledge="goal"
            className="sweep group flex items-center gap-2.5 whitespace-nowrap px-7 py-4 text-lg font-extrabold text-ink [--sweep-from:var(--color-fun-yellow)] [--sweep-to:#fff]"
          >
            入部案内を見る
            <Arrow />
          </Link>
        </div>
      </NightStage>
    </>
  );
}
