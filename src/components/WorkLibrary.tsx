"use client";

import { useState, useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { PlayLink, Screen, Thumb, WorkTags } from "./WorkMedia";

const onHash = (update: () => void) => {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
};

/**
 * Works ページの作品の一覧。右の一覧から選ぶと、左の大きな画面に画像(押すと動画)と説明が出る。
 * 狭い画面では、画面を上に貼り付けて下に一覧を流し、説明は選んだ行の下に開く。
 * /works/#<作品のファイル名> で開くと、その作品を選んだ状態で始まる(狭い画面のトップの、題名からのリンク)
 */
export function WorkLibrary({ works }: { works: Work[] }) {
  const hash = useSyncExternalStore(
    onHash,
    () => window.location.hash.slice(1),
    () => "",
  );
  const [picked, setPicked] = useState<{ slug: string; hash: string }>();
  // 選んだあとで別の作品へのリンクが開かれたら、リンクのほうを優先する
  const slug = picked?.hash === hash ? picked.slug : hash;
  const work = works.find((w) => w.slug === slug) ?? works[0];
  if (!work) return null;

  const pick = (w: Work) => (e: MouseEvent<HTMLButtonElement>) => {
    // 狭い画面では、前に選んでいた行の説明が閉じて行がずれるので、押した行を元の位置に保つ
    const row = e.currentTarget;
    const before = row.getBoundingClientRect().top;
    flushSync(() => setPicked({ slug: w.slug, hash }));
    window.scrollBy({ top: row.getBoundingClientRect().top - before, behavior: "instant" });
  };

  return (
    <div className="relative [overflow-anchor:none] lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
      {/* リンクで開いたときの行き先。どの作品でも、大きな画面の頭を見せる */}
      {works.map((w) => (
        <span key={w.slug} id={w.slug} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      ))}

      <div className="sticky top-(--header) z-20 -mx-5 bg-paper sm:-mx-8 lg:top-[calc(var(--header)+2rem)] lg:mx-0">
        <Screen key={work.slug} work={work} large />
        <div className="hidden pt-5 lg:block">
          <WorkTags work={work} />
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
          <PlayLink work={work} short className="shrink-0" />
        </div>
      </div>

      <ol className="mt-2 lg:mt-0">
        {works.map((w, i) => {
          const year = workFiscalYear(w);
          const on = w === work;
          return (
            <li key={w.slug}>
              {(i === 0 || workFiscalYear(works[i - 1]) !== year) && (
                <p className={`border-b border-ink pb-1.5 text-sm font-extrabold ${i ? "mt-6" : "mt-4 lg:mt-0"}`}>{year}年度</p>
              )}
              <button
                type="button"
                onClick={pick(w)}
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
                  <svg viewBox="0 0 24 24" className="mr-2 size-4 shrink-0 text-fun-yellow max-lg:hidden" aria-hidden="true">
                    <path d="M18 4L4 12l14 8z" fill="currentColor" />
                  </svg>
                )}
              </button>
              {on && (
                <div className="space-y-3 bg-paper-2 p-4 text-sm lg:hidden">
                  <WorkTags work={w} />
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
