"use client";

import Link from "next/link";
import { useState } from "react";
import { WorkCard } from "@/components/WorkCard";
import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { Chronicle } from "./Chronicle";
import { Library } from "./Library";
import { Packed, yearModes, type YearMode } from "./Packed";
import { Tiles } from "./Tiles";
import { views, type ViewId } from "./views";

/** 比べるための、今の Works ページと同じ並べ方(src/app/works/page.tsx) */
function Now({ works }: { works: Work[] }) {
  return (
    <div className="space-y-20">
      {[...new Set(works.map(workFiscalYear))].map((year) => {
        const items = works.filter((w) => workFiscalYear(w) === year);
        return (
          <section key={year}>
            <div className="mb-7 border-b border-ink pb-3">
              <h2 className="text-2xl font-extrabold">{year}年度</h2>
            </div>
            <div className="steps grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((w) => (
                <WorkCard key={w.slug} work={w} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function LabView({ view, works }: { view: ViewId; works: Work[] }) {
  const [mode, setMode] = useState<YearMode>("rail");
  const info = views.find((v) => v.id === view)!;

  return (
    <>
      <div className="wrap py-16 sm:py-20" id="list">
        {view === "now" && <Now works={works} />}
        {view === "a" && <Packed works={works} mode={mode} />}
        {view === "b" && <Tiles works={works} />}
        {view === "c" && <Library works={works} />}
        {view === "d" && <Chronicle works={works} />}
      </div>

      {/* 案を切り替える帯(試作だけのもの) */}
      <div className="lab-hide sticky bottom-0 z-40 bg-ink text-white">
        {view === "a" && (
          <div className="wrap flex items-center gap-1 border-b border-white/20 text-[13px]">
            <span className="mr-2 text-white/70">年度の出し方</span>
            {yearModes.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`h-11 px-3 font-bold ${mode === m.id ? "underline decoration-fun-yellow decoration-2 underline-offset-[6px]" : "text-white/70 hover:text-white"}`}
              >
                {m.name}
              </button>
            ))}
          </div>
        )}
        <div className="wrap flex items-center gap-1 py-1.5">
          <Link href="/works/lab/" className="mr-1 flex h-11 items-center whitespace-nowrap pr-3 text-[13px] font-bold hover:underline">
            ← 並べる
          </Link>
          {views.map((v) => (
            <Link
              key={v.id}
              href={`/works/lab/${v.id}/`}
              aria-current={v.id === view ? "page" : undefined}
              aria-label={`${v.mark} ${v.name}`}
              className={`grid h-11 min-w-11 place-items-center px-2 font-extrabold ${v.id === view ? "bg-white text-ink" : "hover:bg-white/15"}`}
            >
              {v.mark}
            </Link>
          ))}
          <p className="ml-4 hidden min-w-0 truncate text-sm md:block">
            <b className="mr-3">{info.name}</b>
            <span className="text-white/75">{info.note}</span>
          </p>
        </div>
      </div>
    </>
  );
}
