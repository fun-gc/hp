"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { views, type View } from "./views";

type Device = "pc" | "sp";
const WIDTH = { pc: 1280, sp: 390 };
const HEIGHT = { pc: 800, sp: 780 };

/** 案のページをそのまま縮めて見せる。中身の高さを測って全体を出すので、ページの長さもそのまま比べられる */
function Mini({ view, device }: { view: View; device: Device }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / WIDTH[device]));
    ro.observe(box.current!);
    // 中の一覧の高さは、画像や文字の読み込みで変わるので、しばらく測り直す
    const timer = setInterval(() => {
      const list = frame.current?.contentDocument?.getElementById("list");
      if (list) setHeight(list.offsetHeight);
    }, 300);
    return () => {
      ro.disconnect();
      clearInterval(timer);
    };
  }, [device]);

  return (
    <article className="flex w-[62vw] shrink-0 snap-start flex-col sm:w-[40vw] lg:w-auto">
      <h2 className="flex items-baseline gap-2.5">
        <span className="poster-word text-5xl">{view.mark}</span>
        <span className="text-lg font-extrabold">{view.name}</span>
      </h2>
      <p className="mt-2 text-sm leading-relaxed lg:min-h-[4.5rem]">{view.note}</p>
      <div className="mb-3 mt-3 flex items-center justify-between gap-3">
        <Link href={`/works/lab/${view.id}/`} className="press inline-flex h-11 items-center bg-ink px-4 text-[13px] font-bold text-white hover:bg-fun-yellow hover:text-ink" aria-label={`${view.mark} ${view.name}を開いて触る`}>
          開いて触る
        </Link>
        <p className="text-[13px] text-muted">{height ? `画面 ${(height / HEIGHT[device]).toFixed(1)} 枚分` : "読み込み中"}</p>
      </div>
      <div ref={box} className="relative overflow-hidden border border-ink/40 bg-paper hover:border-ink" style={{ height: height * scale || 320 }}>
        <iframe
          ref={frame}
          key={device}
          src={`/works/lab/${view.id}/`}
          title={`${view.name}の縮小表示`}
          tabIndex={-1}
          className="pointer-events-none absolute left-0 top-0 origin-top-left"
          style={{ width: WIDTH[device], height: height || 1600, transform: `scale(${scale})` }}
        />
        <Link href={`/works/lab/${view.id}/`} className="absolute inset-0" tabIndex={-1} aria-hidden="true" />
      </div>
    </article>
  );
}

export function Overview() {
  const [device, setDevice] = useState<Device>("pc");
  return (
    <div className="mx-auto max-w-[110rem] px-5 py-10 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <h1 className="text-2xl font-extrabold sm:text-3xl">Works の見せ方の案</h1>
        <div className="flex border border-ink text-sm font-bold" role="group" aria-label="画面の大きさ">
          {(["pc", "sp"] as const).map((d) => (
            <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)} className={`h-11 px-5 ${device === d ? "bg-ink text-white" : "hover:bg-paper-2"}`}>
              {d === "pc" ? "PC" : "スマホ"}
            </button>
          ))}
        </div>
      </div>
      <div className="-mx-5 flex snap-x scroll-px-5 items-start gap-6 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
        {views.map((v) => (
          <Mini key={v.id} view={v} device={device} />
        ))}
      </div>
    </div>
  );
}
