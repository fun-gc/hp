"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { WorkCard } from "@/components/WorkCard";
import type { Work } from "@/lib/schema";
import { workFiscalYear } from "@/lib/work";
import { Screen } from "./media";

export const yearModes = [
  { id: "rail", name: "レール" },
  { id: "float", name: "ふわっと" },
  { id: "tab", name: "カードの札" },
] as const;
export type YearMode = (typeof yearModes)[number]["id"];

const GAP = 28;

/**
 * 案 A: 新しい順に、そのとき一番低く積まれている列(= いちばん高い位置の空き)へカードをはめていく。
 * この入れ方だと、上から下へ見たときの順番は必ず新しい順のままになる。
 * JS が動く前は普通の格子で出しておく
 */
export function Packed({ works, mode }: { works: Work[]; mode: YearMode }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<number[]>([]);
  const [current, setCurrent] = useState<number>();
  const [moving, setMoving] = useState(false);
  const [focus, setFocus] = useState<number>();
  const years = [...new Set(works.map(workFiscalYear))];

  useLayoutEffect(() => {
    const root = box.current!;
    const items = [...root.children] as HTMLElement[];
    const place = () => {
      const width = root.clientWidth;
      const cols = width >= 900 ? 3 : width >= 560 ? 2 : 1;
      const w = (width - GAP * (cols - 1)) / cols;
      root.style.display = "block";
      root.style.position = "relative";
      for (const el of items) {
        el.style.position = "absolute";
        el.style.width = `${w}px`;
      }
      const bottoms = Array<number>(cols).fill(0);
      for (const [el, h] of items.map((el) => [el, el.offsetHeight] as const)) {
        const col = bottoms.indexOf(Math.min(...bottoms));
        el.style.left = `${col * (w + GAP)}px`;
        el.style.top = `${bottoms[col]}px`;
        bottoms[col] += h + GAP;
      }
      root.style.height = `${Math.max(...bottoms) - GAP}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(root);
    items.forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [works, mode]);

  useEffect(() => {
    let timer = 0;
    const read = () => {
      const root = box.current!;
      const vh = innerHeight;
      const r = root.getBoundingClientRect();
      const items = [...root.children].map((el) => [Number((el as HTMLElement).dataset.year), el.getBoundingClientRect()] as const);
      const shown = items.filter(([, b]) => Math.min(b.bottom, vh) - Math.max(b.top, 64) > Math.min(b.height, vh) * 0.4).map(([y]) => y);
      setVisible((prev) => {
        const next = [...new Set(shown)];
        return next.join() === prev.join() ? prev : next;
      });
      // 読んでいる位置の線。一覧の終わりに近づくほど画面の下へ動かし、最後の年度まで必ず届くようにする
      const progress = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      const line = vh * (0.3 + 0.6 * progress);
      setCurrent(items.filter(([, b]) => b.top <= line).at(-1)?.[0]);
      return r.top < vh * 0.7 && r.bottom > vh * 0.3;
    };
    const onScroll = () => {
      setMoving(read());
      clearTimeout(timer);
      timer = window.setTimeout(() => setMoving(false), 900);
    };
    const first = requestAnimationFrame(read);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", read);
    return () => {
      cancelAnimationFrame(first);
      clearTimeout(timer);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", read);
    };
  }, [works, mode]);

  const jump = (year: number) => {
    const el = [...box.current!.children].find((c) => Number((c as HTMLElement).dataset.year) === year)!;
    scrollTo({ top: scrollY + el.getBoundingClientRect().top - (innerWidth >= 1024 ? 104 : 136) });
  };

  const cards = (
    <div ref={box} className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {works.map((w, i) => {
        const year = workFiscalYear(w);
        const first = i === 0 || workFiscalYear(works[i - 1]) !== year;
        return (
          <div key={w.slug} data-year={year} className={`transition-opacity duration-300 ${focus && focus !== year ? "opacity-20" : ""}`}>
            {mode === "tab" && first && (
              <p className="flex items-end gap-3">
                <span className="bg-ink px-3 py-1.5 text-sm font-extrabold text-white">{year}年度</span>
                <span className="mb-px h-px flex-1 bg-ink" aria-hidden="true" />
              </p>
            )}
            <WorkCard work={w} media={<Screen work={w} />} />
          </div>
        );
      })}
    </div>
  );

  if (mode === "rail") {
    return (
      <div className="lg:grid lg:grid-cols-[7.5rem_minmax(0,1fr)] lg:gap-8">
        <nav
          aria-label="年度"
          className="sticky top-16 z-20 -mx-5 mb-6 bg-paper/85 px-5 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-28 lg:mx-0 lg:mb-0 lg:self-start lg:bg-transparent lg:px-0 lg:backdrop-blur-none"
        >
          <ul className="flex items-center gap-1 lg:flex-col lg:items-stretch lg:border-l lg:border-ink/40">
            {years.map((y) => {
              const on = visible.includes(y);
              return (
                <li key={y}>
                  <button
                    type="button"
                    onClick={() => jump(y)}
                    onMouseEnter={() => setFocus(y)}
                    onMouseLeave={() => setFocus(undefined)}
                    aria-current={on || undefined}
                    className={`relative flex h-12 items-center px-2 font-poster font-light lining-nums tabular-nums tracking-tight transition-all duration-500 lg:h-14 lg:pl-4 ${
                      on ? "text-[1.7rem] text-ink lg:text-[2.6rem]" : "text-lg text-muted hover:text-ink lg:text-xl"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-1.5 left-2 right-2 h-0.5 bg-ink transition-transform duration-500 lg:inset-y-0 lg:-left-0.5 lg:right-auto lg:h-auto lg:w-[3px] ${on ? "" : "scale-0"}`}
                    />
                    {y}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        {cards}
      </div>
    );
  }

  return (
    <>
      {cards}
      {mode === "float" && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed left-1/2 top-1/2 z-30 grid -translate-x-1/2 -translate-y-1/2 place-items-center px-20 py-16 transition-opacity lg:px-40 lg:py-28 ${
            moving && current ? "opacity-100 duration-200" : "opacity-0 duration-700"
          }`}
        >
          <span className="lab-year-fog absolute inset-0" />
          <span className="poster-word relative text-[6.5rem] lining-nums tabular-nums lg:text-[13rem]">{current}</span>
        </div>
      )}
    </>
  );
}
