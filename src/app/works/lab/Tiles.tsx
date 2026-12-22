"use client";

import { useRef, useState } from "react";
import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { hasVideo, PlayLink, Screen, Tags, Thumb } from "./media";

/**
 * 案 B: 大小のタイルで必ず長方形に収まる敷き方を決める。大きいタイルは 4 マス分なので、
 * 大きいタイルの数を「作品数を 4 で割った余り」にそろえると、4 列でも 2 列でも最後の行まで埋まる。
 * 大きいタイル 1 枚の横に小さいタイル 4 枚を置き、小さいタイルが足りない所は大きいタイルを 2 枚並べる
 */
function pack(count: number) {
  let big = Math.min(count, count % 4 || 4);
  let small = count - big;
  const size: ("left" | "right" | undefined)[] = [];
  let side: "left" | "right" = "left";
  while (big > 0) {
    if (small >= 4) {
      size.push(side, undefined, undefined, undefined, undefined);
      small -= 4;
      big -= 1;
      side = side === "left" ? "right" : "left";
    } else {
      size.push("left", ...(big > 1 ? (["right"] as const) : []));
      big -= 2;
    }
  }
  return size.concat(Array(small).fill(undefined));
}

export function Tiles({ works }: { works: Work[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number>();
  const sizes = pack(works.length);
  const work = open === undefined ? undefined : works[open];
  const show = (i: number) => {
    setOpen((i + works.length) % works.length);
    if (!dialog.current!.open) dialog.current!.showModal();
  };

  return (
    <>
      <div className="lab-tiles-box">
        <ul className="lab-tiles">
          {works.map((w, i) => (
            <li key={w.slug} data-big={sizes[i]}>
              <button type="button" onClick={() => show(i)} className="group relative block size-full overflow-hidden bg-ink text-left text-white [container-type:inline-size]">
                <Thumb work={w} large={Boolean(sizes[i])} />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent px-3 pb-2.5 pt-10 lg:px-4 lg:pb-3.5">
                  <span className={`block font-mono text-white/75 ${sizes[i] ? "text-[13px]" : "text-xs"}`}>{workFiscalYear(w)}年度</span>
                  <span className={`line-clamp-2 font-extrabold leading-snug ${sizes[i] ? "text-xl lg:text-3xl" : "text-[13px] lg:text-base"}`}>{w.title}</span>
                </span>
                {hasVideo(w) && (
                  <span className={`absolute right-0 top-0 grid place-items-center bg-fun-yellow text-ink ${sizes[i] ? "size-11" : "size-7"}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="size-1/2">
                      <path d="M6 4l14 8-14 8z" fill="currentColor" />
                    </svg>
                  </span>
                )}
                <span className="absolute inset-0 border-fun-yellow transition-[border-width] duration-150 group-hover:border-4 group-focus-visible:border-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>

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
        className="lab-dialog m-auto max-h-[calc(100dvh-2rem)] w-[min(60rem,calc(100vw-1.5rem))] max-w-none overflow-y-auto bg-paper-2 text-ink"
      >
        {work && (
          <>
            <Screen key={work.slug} work={work} />
            <div className="grid gap-4 p-5 sm:p-7 lg:grid-cols-[2fr_3fr] lg:gap-8">
              <div className="space-y-3">
                <Tags work={work} />
                <h2 className="text-2xl font-extrabold leading-snug">{work.title}</h2>
                <p className="text-sm text-muted">{work.authors.join(" / ")}</p>
              </div>
              <div className="space-y-5">
                <p className="whitespace-pre-line leading-relaxed">{work.body}</p>
                <PlayLink work={work} />
              </div>
            </div>
            <div className="sticky bottom-0 flex border-t border-ink/25 bg-paper-2 text-sm font-bold">
              <button type="button" className="h-12 flex-1 hover:bg-ink hover:text-white" onClick={() => show(open! - 1)}>
                ← 前の作品
              </button>
              <button type="button" className="h-12 flex-1 border-x border-ink/25 hover:bg-ink hover:text-white" onClick={() => dialog.current!.close()}>
                閉じる
              </button>
              <button type="button" className="h-12 flex-1 hover:bg-ink hover:text-white" onClick={() => show(open! + 1)}>
                次の作品 →
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
