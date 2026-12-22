"use client";

import { useState } from "react";
import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { PlayLink, Screen, Tags, Thumb } from "./media";

/** 案 C: 右の一覧から選ぶと、左の大きな画面が切り替わる。狭い画面では、画面を上に貼り付けて下に一覧を流す */
export function Library({ works }: { works: Work[] }) {
  const [index, setIndex] = useState(0);
  const work = works[index];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
      <div className="sticky top-16 z-20 -mx-5 bg-paper sm:-mx-8 lg:top-24 lg:mx-0" aria-live="polite">
        <Screen key={work.slug} work={work} />
        <div className="hidden pt-5 lg:block">
          <Tags work={work} />
          <div className="mt-3 flex items-start justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight">{work.title}</h2>
              <p className="mt-1.5 text-sm text-muted">{work.authors.join(" / ")}</p>
            </div>
            <PlayLink work={work} className="shrink-0" />
          </div>
          <p className="mt-4 max-w-3xl leading-relaxed">{work.body}</p>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-ink px-5 py-2 sm:px-8 lg:hidden">
          <h2 className="line-clamp-2 font-extrabold leading-snug">{work.title}</h2>
          <PlayLink work={work} className="shrink-0 [&>span:first-of-type]:hidden" />
        </div>
      </div>

      <ol className="mt-2 lg:mt-0">
        {works.map((w, i) => {
          const year = workFiscalYear(w);
          const on = i === index;
          return (
            <li key={w.slug}>
              {(i === 0 || workFiscalYear(works[i - 1]) !== year) && (
                <p className={`border-b border-ink pb-1.5 text-sm font-extrabold ${i ? "mt-6" : "mt-4 lg:mt-0"}`}>{year}年度</p>
              )}
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={on}
                className={`group flex w-full items-center gap-3.5 border-b border-ink/20 p-1.5 text-left transition-colors ${on ? "bg-ink text-white" : "hover:bg-paper-2"}`}
              >
                <span className="relative aspect-video w-24 shrink-0 overflow-hidden bg-ink [container-type:inline-size]">
                  <Thumb work={w} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-[15px] font-bold leading-snug">{w.title}</span>
                  <span className={`mt-0.5 block truncate text-[13px] ${on ? "text-white/70" : "text-muted"}`}>{w.event}</span>
                </span>
                {on && (
                  <svg viewBox="0 0 24 24" className="mr-2 size-4 shrink-0 text-fun-yellow" aria-hidden="true">
                    <path d="M18 4L4 12l14 8z" fill="currentColor" className="max-lg:hidden" />
                  </svg>
                )}
              </button>
              {on && (
                <div className="space-y-3 bg-paper-2 p-4 text-sm lg:hidden">
                  <Tags work={w} />
                  <p className="text-muted">{w.authors.join(" / ")}</p>
                  {w.body && <p className="leading-relaxed">{w.body}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
