"use client";

import { useState } from "react";
import { playLinkEn } from "@/lib/en";
import type { Work } from "@/lib/schema";
import { workPoster } from "@/lib/work";

// 作品を見せる部品。Works ページ(WorkLibrary)とトップ(WorkTiles、WorkTimeline)で使う

/* eslint-disable @next/next/no-img-element -- GIF や外部サムネイルをそのまま表示する */
/** 作品の画像。親に position と大きさが要る。大きく見せるときは large を付ける */
export function Thumb({ work, large = false }: { work: Work; large?: boolean }) {
  if (large) return <LargeThumb work={work} />;
  const src = workPoster(work);
  if (!src) {
    return <span className="absolute inset-0 grid place-items-center font-poster text-[clamp(0.8rem,14cqi,1.9rem)] font-light tracking-widest text-white/40">NO IMAGE</span>;
  }
  if (!work.thumbnail) {
    return <img src={src} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]" />;
  }
  // タイトル画面などが切れないよう全体を表示し、余白には同じ画像をぼかして敷く
  return (
    <>
      <img src={src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 size-full scale-110 object-cover opacity-60 blur-xl" />
      <img src={src} alt="" loading="lazy" className="relative size-full object-contain transition duration-500 group-hover:scale-[1.03]" />
    </>
  );
}

/** 大きく見せるときの画像。YouTube の高解像度のサムネイルを試し、ない動画では普通のサムネイルに戻す */
function LargeThumb({ work }: { work: Work }) {
  const [missing, setMissing] = useState(false);
  if (work.thumbnail || !work.youtubeId || missing) return <Thumb work={work} />;
  // ない動画では、エラーのほかに幅 120px の灰色の画像が返ってくることもある
  const check = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth <= 120) setMissing(true);
  };
  return (
    <img
      ref={check}
      src={`https://i.ytimg.com/vi/${work.youtubeId}/maxresdefault.jpg`}
      alt=""
      className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
      onError={() => setMissing(true)}
      onLoad={(e) => check(e.currentTarget)}
    />
  );
}
/* eslint-enable @next/next/no-img-element */

/**
 * 16:9 の画面。動画のある作品は、画像を押すとその場で再生する(再生マークは出さない)。押すまで動画は読み込まない。
 * 作品を切り替えて使うときは key を変えて、再生を止める。
 * ledge を付けると、トップでパネルから飛び出した走者が集める足場になる(PageRun.tsx)
 */
export function Screen({ work, large = false, ledge = false, className = "" }: { work: Work; large?: boolean; ledge?: boolean; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const image = <Thumb work={work} large={large} />;
  return (
    <div data-ledge={ledge ? "card" : undefined} className={`day relative aspect-video overflow-hidden bg-ink [container-type:inline-size] ${className}`}>
      {playing && work.videoPath ? (
        <video className="absolute inset-0 size-full object-contain" controls autoPlay playsInline src={work.videoPath} aria-label={`${work.title} の紹介動画`} />
      ) : playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${work.youtubeId}?autoplay=1`}
          title={`${work.title} の紹介動画`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : work.videoPath || work.youtubeId ? (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 cursor-pointer" aria-label={`${work.title} の紹介動画を再生`}>
          {image}
        </button>
      ) : (
        image
      )}
    </div>
  );
}

export function WorkTags({ work }: { work: Work }) {
  return (
    <div className="flex flex-wrap gap-2 text-[13px]">
      {work.event && <span className="bg-ink px-2 py-0.5 font-bold text-white">{work.event}</span>}
      {work.tags.map((t) => (
        <span key={t} className="border border-ink/30 px-2 py-0.5 font-mono text-xs text-muted">
          {t}
        </span>
      ))}
    </div>
  );
}

/** 遊べる場所へのボタン。short を付けると、狭い画面で場所の名前を省く */
export function PlayLink({ work, short = false, ledge = false, className = "" }: { work: Work; short?: boolean; ledge?: boolean; className?: string }) {
  if (!work.playUrl) return null;
  const play = playLinkEn(work);
  return (
    <a
      href={work.playUrl}
      target="_blank"
      rel="noreferrer"
      data-ledge={ledge || undefined}
      className={`press inline-flex min-h-11 w-fit items-center gap-3 bg-ink px-4 py-2 font-mono text-xs font-medium tracking-[0.16em] text-white transition-colors hover:bg-fun-yellow hover:text-on-yellow ${className}`}
    >
      {play.verb}
      {play.host && <span className={`font-normal opacity-70 ${short ? "max-lg:hidden" : ""}`}>{play.host}</span>}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
