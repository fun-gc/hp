"use client";

import { useState } from "react";
import type { Work } from "@/lib/schema";
import { workPoster } from "@/lib/work";

// 作品を見せる部品。トップ(WorkTiles)と Works ページ(WorkLibrary、WorkTimeline)で使う

/* eslint-disable @next/next/no-img-element -- GIF や外部サムネイルをそのまま表示する */
/** 作品の画像。親に position と大きさが要る。大きく見せるときは large を付ける */
export function Thumb({ work, large = false }: { work: Work; large?: boolean }) {
  if (large) return <LargeThumb work={work} />;
  const src = workPoster(work);
  if (!src) {
    return <span className="absolute inset-0 grid place-items-center text-[clamp(0.75rem,7cqi,1.25rem)] font-bold text-white/60">画像なし</span>;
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
 * 16:9 の画面。動画のある作品は、画像の右下の角に小さな札(VideoLabel)を付け、画像を押すとその場で再生する。押すまで動画は読み込まない。
 * 作品を切り替えて使うときは key を変えて、再生を止める。
 */
export function Screen({ work, large = false, className = "" }: { work: Work; large?: boolean; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const image = <Thumb work={work} large={large} />;
  return (
    <div className={`day relative aspect-video overflow-hidden bg-ink [container-type:inline-size] ${className}`}>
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
          <VideoLabel />
        </button>
      ) : (
        image
      )}
    </div>
  );
}

/** 動画のある作品の、画像の角に付ける札。絵をなるべく隠さないよう小さくし、カーソルが乗ると PlayLink と同じ黄色に変わる */
function VideoLabel() {
  return (
    <span className="absolute bottom-0 right-0 flex h-8 items-center gap-2 bg-ink pl-3 pr-3.5 text-[13px] font-bold text-white transition-colors group-hover:bg-fun-yellow group-hover:text-on-yellow group-focus-visible:bg-fun-yellow group-focus-visible:text-on-yellow lg:h-9 lg:text-sm">
      <svg viewBox="0 0 10 12" className="h-2.5" aria-hidden="true">
        <path d="M0 0l10 6-10 6z" fill="currentColor" />
      </svg>
      動画
    </span>
  );
}

export function WorkTags({ work }: { work: Work }) {
  return (
    <div className="flex flex-wrap gap-2 text-[13px]">
      {work.event && <span className="bg-ink px-2 py-0.5 font-bold text-white">{work.event}</span>}
      {work.tags.map((t) => (
        <span key={t} className="border border-ink/30 px-2 py-0.5 text-muted">
          {t}
        </span>
      ))}
    </div>
  );
}

/** 遊べる場所へのボタン */
export function PlayLink({ work, className = "" }: { work: Work; className?: string }) {
  if (!work.playUrl) return null;
  return (
    <a
      href={work.playUrl}
      target="_blank"
      rel="noreferrer"
      className={`press inline-flex min-h-11 w-fit items-center gap-2 bg-ink px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-fun-yellow hover:text-on-yellow ${className}`}
    >
      {work.playLabel ?? "遊ぶ"}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
