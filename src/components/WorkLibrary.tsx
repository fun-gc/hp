"use client";

import { useState } from "react";
import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { PlayLink, Screen, Thumb, WorkTags } from "./WorkMedia";

/**
 * Works ページの作品(広い画面)。右の一覧から選ぶと、左の大きな画面に画像(押すと動画)と説明が出る。
 * 狭い画面では、代わりに WorkTimeline を出す
 */
export function WorkLibrary({ works, className = "" }: { works: Work[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const work = works[index];
  if (!work) return null;

  return (
    <div className={`grid grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] items-start gap-10 ${className}`}>
      <div className="sticky top-[calc(var(--header)+2rem)]">
        <Screen key={work.slug} work={work} large />
        <div className="pt-5">
          <WorkTags work={work} />
          <div className="mt-3 flex items-start justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight">{work.title}</h2>
              <p className="mt-1.5 text-sm text-muted">{work.authors.join(" / ")}</p>
            </div>
            <PlayLink work={work} className="shrink-0" />
          </div>
          <p className="mt-4 max-w-3xl whitespace-pre-line leading-relaxed">{work.body}</p>
        </div>
      </div>

      <ol>
        {works.map((w, i) => {
          const year = workFiscalYear(w);
          const on = i === index;
          return (
            <li key={w.slug}>
              {(i === 0 || workFiscalYear(works[i - 1]) !== year) && (
                <p className={`border-b border-ink pb-1.5 text-sm font-extrabold ${i ? "mt-6" : ""}`}>{year}年度</p>
              )}
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={on}
                className={`group flex w-full cursor-pointer items-center gap-3.5 border-b border-ink/20 p-1.5 text-left transition-colors ${on ? "bg-ink text-white" : "hover:bg-paper-2"}`}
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
                    <path d="M18 4L4 12l14 8z" fill="currentColor" />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
