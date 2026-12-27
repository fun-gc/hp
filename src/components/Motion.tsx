"use client";

import { useEffect, useRef } from "react";

/**
 * ポスターの舞台(.stage)に奥行きを付ける。スクロールの進み(0〜1)に合わせて、
 * 中の層(depth クラスの付いた要素)を、それぞれの --drift に応じて違う量だけ動かす。カーソルには反応させない。
 * 位置を CSS 変数で渡すと、毎コマ、計算し直す範囲が広がって重いので、層の translate に直接入れる(globals.css の .depth)。
 * 舞台が画面に見えている間だけ動かす。動きを減らす設定のときは何もしない
 */
export function StageMotion() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const stage = ref.current?.closest<HTMLElement>(".stage");
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = [...stage.querySelectorAll<HTMLElement | SVGElement>(".depth")].map((el) => ({
      el,
      drift: Number(el.style.getPropertyValue("--drift")),
    }));

    let raf = 0;
    let visible = false;
    let now = 0;

    const frame = () => {
      raf = 0;
      const rect = stage.getBoundingClientRect();
      const s = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      if (s === now) return;
      now = s;
      for (const { el, drift } of layers) el.style.translate = `0 ${(s * drift).toFixed(4)}cqw`;
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(stage);
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", kick);
      cancelAnimationFrame(raf);
      for (const { el } of layers) el.style.translate = "";
    };
  }, []);
  return <span ref={ref} hidden />;
}
