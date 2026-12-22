import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { PlayLink, Screen, Tags } from "./media";

/** 案 D: 1 行に 1 作品。左の大きな年度は CSS の sticky だけで、その年度の作品が続くあいだ付いてくる */
export function Chronicle({ works }: { works: Work[] }) {
  const years = [...new Set(works.map(workFiscalYear))];
  return (
    <div className="space-y-14 lg:space-y-0">
      {years.map((year) => (
        <section key={year} className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 lg:border-t lg:border-ink">
          <h2 className="sticky top-16 z-20 -mx-5 flex items-baseline gap-2 border-b border-ink bg-paper/90 px-5 py-2 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-24 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0 lg:py-7 lg:backdrop-blur-none">
            <span className="poster-word text-4xl lining-nums tabular-nums lg:text-[4.9rem]">{year}</span>
            <span className="whitespace-nowrap text-sm font-bold">年度</span>
          </h2>
          <ul>
            {works
              .filter((w) => workFiscalYear(w) === year)
              .map((w) => (
                <li key={w.slug} className="grid gap-4 border-b border-ink/25 py-6 last:border-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:gap-7 lg:py-8">
                  <Screen work={w} className="self-start" />
                  <div className="flex flex-col items-start gap-3">
                    <Tags work={w} />
                    <h3 className="text-xl font-extrabold leading-snug lg:text-2xl">{w.title}</h3>
                    <p className="text-sm text-muted">{w.authors.join(" / ")}</p>
                    {w.body && <p className="text-[15px] leading-relaxed">{w.body}</p>}
                    <PlayLink work={w} className="mt-1" />
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
