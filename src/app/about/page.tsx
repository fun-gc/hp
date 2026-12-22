import type { Metadata } from "next";
import Link from "next/link";
import { Cube, cubeCycle } from "@/components/Cube";
import { PageHeading, SubHead } from "@/components/Heading";
import { Arrow } from "@/components/Poster";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "活動紹介" };

const activities = [
  {
    title: "ゲーム開発講座",
    text: "Unity を使ったゲーム開発講座を定期的に開いています。1 回 90 分で、まずは実際に動かしてみて、あとから用語や仕組みを確認します。",
    link: { href: "/course/", label: "講座の内容と日程を見る" },
  },
  {
    title: `新入生歓迎イベント ${site.events.welcome} での展示`,
    text: "春の新入生歓迎イベントでは、メンバーがつくったゲームを展示します。",
  },
  {
    title: `学校祭「${site.events.festival}」での展示`,
    text: "毎年の学校祭で、1 年間の成果としてゲームを展示しています。これまでの作品は作品ページから遊べます。",
    link: { href: "/works/", label: "これまでの作品を見る" },
  },
  {
    title: "チームでの長期開発",
    text: "企画、プログラム、グラフィック、サウンドを分担して、ひとつのゲームをじっくりつくっています。",
    id: "team",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeading en="ABOUT" lead={`FUNGC は${site.university}のゲーム制作サークルです。ふだんは Discord と学内で活動しています。`} />

      <div className="wrap py-16 sm:py-20">
        <ul>
          {activities.map((a, i) => (
            <li key={a.title} id={a.id} className="grid scroll-mt-24 grid-cols-[auto_1fr] gap-x-4 border-b border-ink/25 py-9 first:pt-0 sm:gap-x-6">
              <Cube color={cubeCycle[i % 3]} className="size-8 sm:size-10" />
              <div className="space-y-3">
                <h2 className="text-xl font-extrabold sm:text-2xl">{a.title}</h2>
                <p className="max-w-3xl leading-relaxed text-ink-2">{a.text}</p>
                {a.id === "team" && (
                  <p className="flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-1 border-l-4 border-fun-yellow bg-paper-2 px-5 py-4">
                    <span className="text-sm font-bold text-muted">開発中</span>
                    <span className="font-bold">いまはメトロイドヴァニアをつくっています。</span>
                  </p>
                )}
                {a.link && (
                  <Link href={a.link.href} className="hit group relative inline-flex items-center gap-2 text-[15px] font-bold underline underline-offset-4 hover:bg-fun-yellow">
                    {a.link.label}
                    <Arrow />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>

        <section className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SubHead>FUNGC のこれまで</SubHead>
            <p className="leading-relaxed text-ink-2">
              もとは「FUGU(FUN Game Unity)」という名前で、Global Game Jam に出たり、未来祭でオンライン展示をしたりしていました。いまは FUNGC({site.fullName})として活動しています。
            </p>
          </div>
          <div>
            <SubHead>活動場所</SubHead>
            <dl className="divide-y divide-ink/20">
              <div className="flex flex-wrap gap-x-4 pb-3">
                <dt className="w-24 font-bold">オンライン</dt>
                <dd className="leading-relaxed">Discord サーバー(日々の相談、作品共有、お知らせ)</dd>
              </div>
              <div className="flex flex-wrap gap-x-4 pt-3">
                <dt className="w-24 font-bold">学内</dt>
                <dd className="leading-relaxed">{site.university}(講座、展示準備)</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </>
  );
}
