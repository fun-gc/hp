import type { Metadata } from "next";
import { PageHeading, SubHead } from "@/components/Heading";
import { Arrow } from "@/components/Poster";
import { ScheduleCalendar } from "@/components/ScheduleCalendar";
import { getSchedule } from "@/lib/content";
import { todayInJapan } from "@/lib/date";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "講座" };

export default function CoursePage() {
  const events = getSchedule();
  const buildDate = todayInJapan();

  return (
    <>
      <PageHeading
        en="COURSE"
        lead={
          <>
            Unity をメインにしたゲーム開発講座です。
            <br />
            初めての方も気軽にお声かけください。
          </>
        }
      />

      <div className="wrap py-16 sm:py-20">
        <section id="schedule" className="scroll-mt-24">
          <SubHead>講座・イベントの日程</SubHead>
          <p className="mb-6 text-muted">
            日付を押すと、その日の予定だけを表示します。
          </p>
          <ScheduleCalendar events={events} buildDate={buildDate} />
          {/* 講座資料のリポジトリを公開したら(site.courseRepoPublic)、ここにリンクを出す */}
          {site.courseRepoPublic && (
            <a
              href={site.courseRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="sweep group mt-8 inline-flex items-center gap-2 px-6 py-3 font-bold text-white [--sweep-from:var(--color-ink)] [--sweep-to:var(--color-fun-yellow)] hover:text-ink"
            >
              講座の資料を見る(GitHub)
              <Arrow />
            </a>
          )}
        </section>
      </div>
    </>
  );
}
