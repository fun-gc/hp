"use client";

import { useState } from "react";
import { Poster } from "@/components/WorkCard";
import { playLinkEn } from "@/lib/en";
import type { Work } from "@/lib/schema";
import { workPoster } from "@/lib/work";

/* eslint-disable @next/next/no-img-element -- 外部サムネイルをそのまま表示する */
/** 大きく見せるときの画像。YouTube の高解像度のサムネイルを試し、ない動画では普通のサムネイルに戻す */
function LargePoster({ work }: { work: Work }) {
  const [large, setLarge] = useState(true);
  const src = workPoster(work);
  if (!src) return <NoImage />;
  if (work.thumbnail) return <Poster src={src} contain />;
  return (
    <img
      src={large ? `https://i.ytimg.com/vi/${work.youtubeId}/maxresdefault.jpg` : src}
      alt=""
      className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.03]"
      onError={() => setLarge(false)}
      // ない動画では、エラーの代わりに幅 120px の灰色の画像が返ってくる
      onLoad={(e) => e.currentTarget.naturalWidth <= 120 && setLarge(false)}
    />
  );
}
/* eslint-enable @next/next/no-img-element */

function NoImage() {
  return <span className="absolute inset-0 grid place-items-center font-poster text-[clamp(0.8rem,14cqi,1.9rem)] font-light tracking-widest text-white/40">NO IMAGE</span>;
}

/** サムネイルだけ。親に position と大きさが要る */
export function Thumb({ work, large = false }: { work: Work; large?: boolean }) {
  const src = workPoster(work);
  if (large) return <LargePoster key={work.slug} work={work} />;
  return src ? <Poster src={src} contain={Boolean(work.thumbnail)} /> : <NoImage />;
}

export const hasVideo = (work: Work) => Boolean(work.videoPath || work.youtubeId);

/** 16:9 の画面。動画のある作品は、押すとその場で再生する。作品を切り替えるときは key を変えて、再生を止める */
export function Screen({ work, className = "" }: { work: Work; className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`relative aspect-video overflow-hidden bg-ink [container-type:inline-size] ${className}`}>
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
      ) : hasVideo(work) ? (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`${work.title} の紹介動画を再生`}>
          <Thumb work={work} large />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-14 place-items-center bg-fun-yellow text-ink transition group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="ml-1 size-6" aria-hidden="true">
                <path d="M6 4l14 8-14 8z" fill="currentColor" />
              </svg>
            </span>
          </span>
        </button>
      ) : (
        <Thumb work={work} large />
      )}
    </div>
  );
}

export function Tags({ work }: { work: Work }) {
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

export function PlayLink({ work, className = "" }: { work: Work; className?: string }) {
  if (!work.playUrl) return null;
  const play = playLinkEn(work);
  return (
    <a
      href={work.playUrl}
      target="_blank"
      rel="noreferrer"
      className={`press inline-flex min-h-11 w-fit items-center gap-3 bg-ink px-4 py-2 font-mono text-xs font-medium tracking-[0.16em] text-white transition-colors hover:bg-fun-yellow hover:text-ink ${className}`}
    >
      {play.verb}
      {play.host && <span className="font-normal opacity-70">{play.host}</span>}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
