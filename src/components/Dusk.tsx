"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Rgb = readonly [number, number, number];
// 昼の紙の色 → 夕方 → 夜の建物(globals.css の .night)のいちばん上の色。
// 夕方の 2 色のあいだは、墨の文字も白い文字も読みにくい明るさなので、そこには止まらず一息に飛び越える
const DAY: Rgb = [221, 225, 229];
const EVENING: Rgb = [137, 151, 165];
const TWILIGHT: Rgb = [66, 82, 99];
const NIGHT: Rgb = [7, 13, 21];
/** 文字を白に切り替えるところ(0〜1) */
const TURN = 0.45;

const mix = (a: Rgb, b: Rgb, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(" ")})`;

/**
 * 読み進めるにつれて日が暮れる区画。区画の頭が画面の上に来るまでは昼で、区画の終わりが画面の下に見えるときに夜になる。
 * すぐ下に夜の建物(NightStage)を置くと、色が切れ目なくつながる。
 * 色は --dusk に入れる(globals.css の .dusk)。暗くなったら data-dark を付け、中の色(ink、paper など)を夜のものに入れ替える。
 * JS が動かないときは昼のまま
 */
export function Dusk({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      el.style.setProperty("--dusk", t < TURN ? mix(DAY, EVENING, t / TURN) : mix(TWILIGHT, NIGHT, (t - TURN) / (1 - TURN)));
      el.toggleAttribute("data-dark", t >= TURN);
    };
    const kick = () => {
      raf ||= requestAnimationFrame(paint);
    };
    kick();
    const ro = new ResizeObserver(kick);
    ro.observe(el);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);
  return (
    <div ref={ref} className="dusk">
      {children}
    </div>
  );
}
