"use client";

import { useRef, useState } from "react";
import type { Work } from "@/lib/schema";
import { tileSizes } from "@/lib/tiles";
import { workFiscalYear } from "@/lib/work";
import { PlayLink, Screen, Thumb, WorkTags } from "./WorkMedia";

/**
 * トップの作品(広い画面)。画像を大小のタイルで、すき間なく敷き詰める(大きさの決め方は src/lib/tiles.ts、組み方は globals.css の .tiles)。
 * 押すと、動画と説明の窓が開く。狭い画面では、代わりに WorkTimeline を出す。
 * どのタイルも、パネルから飛び出した走者が集める足場になる(data-ledge="card"。PageRun.tsx)
 */
export function WorkTiles({ works, className = "" }: { works: Work[]; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number>();
  const sizes = tileSizes(works.length);
  const work = open === undefined ? undefined : works[open];
  const show = (i: number) => {
    setOpen((i + works.length) % works.length);
    if (!dialog.current!.open) dialog.current!.showModal();
  };

  return (
    <div className={`tiles-box ${className}`}>
      <ul className="tiles">
        {works.map((w, i) => {
          const big = Boolean(sizes[i]);
          return (
            <li key={w.slug} data-big={sizes[i]}>
              <button
                type="button"
                data-ledge="card"
                onClick={() => show(i)}
                className="day group relative block size-full cursor-pointer overflow-hidden bg-ink text-left text-white transition-shadow duration-200 [container-type:inline-size]"
              >
                <Thumb work={w} large={big} />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent px-4 pb-3.5 pt-10">
                  <span className="block font-mono text-[13px] text-white/75">{workFiscalYear(w)}年度</span>
                  <span className={`line-clamp-2 font-extrabold leading-snug ${big ? "text-3xl" : ""}`}>{w.title}</span>
                </span>
                <span className="absolute inset-0 border-fun-yellow transition-[border-width] duration-150 group-hover:border-4 group-focus-visible:border-4" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(undefined)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (open === undefined || (e.target as HTMLElement).tagName === "VIDEO") return;
          if (e.key === "ArrowRight") show(open + 1);
          if (e.key === "ArrowLeft") show(open - 1);
        }}
        aria-label={work?.title}
        className="day m-auto max-h-[calc(100dvh-2rem)] w-[min(60rem,calc(100vw-1.5rem))] max-w-none overflow-y-auto bg-paper-2 text-ink backdrop:bg-[#15202a]/75"
      >
        {work && (
          <>
            <Screen key={work.slug} work={work} large />
            <div className="grid grid-cols-[2fr_3fr] gap-8 p-7">
              <div className="space-y-3">
                <WorkTags work={work} />
                <h3 className="text-2xl font-extrabold leading-snug">{work.title}</h3>
                <p className="text-sm text-muted">{work.authors.join(" / ")}</p>
              </div>
              <div className="space-y-5">
                {work.body && <p className="whitespace-pre-line leading-relaxed">{work.body}</p>}
                <PlayLink work={work} />
              </div>
            </div>
            <div className="sticky bottom-0 flex border-t border-ink/25 bg-paper-2 text-sm font-bold">
              <button type="button" className="h-12 flex-1 cursor-pointer hover:bg-ink hover:text-white" onClick={() => show(open! - 1)}>
                ← 前の作品
              </button>
              <button type="button" className="h-12 flex-1 cursor-pointer border-x border-ink/25 hover:bg-ink hover:text-white" onClick={() => dialog.current!.close()}>
                閉じる
              </button>
              <button type="button" className="h-12 flex-1 cursor-pointer hover:bg-ink hover:text-white" onClick={() => show(open! + 1)}>
                次の作品 →
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
