import Link from "next/link";
import type { ReactNode } from "react";
import { delay as d, type Vars } from "@/lib/motion";
import { navItems } from "@/lib/site";
import { StageMotion } from "./Motion";
import { Arrow, StackPhoto, type PhotoName } from "./Poster";

// 奥行き(globals.css の .depth)。写真と、その手前に浮かせるページ名
const BUILDING: Vars = { "--depth": 0.35, "--drift": 1.5 };
const WORD: Vars = { "--depth": 0.9, "--drift": -1.5 };
type Pt = [number, number];

/**
 * ページと、建物「THE STACK」の箱の対応。いちばん外側の列の箱が、上から順にメニューの並びになっている
 * (tools/poster-render/scene.py の SPRITE_AT)。code は建物の軒裏に書いてある箱の番号、sign は穴あきパネルの絵。
 * film は、そのページの寄りの写真(zoom-*、幅 100 × 高さ 62.5)の中での穴あきパネルの四隅で、黄色いフィルムを貼る位置
 * (scene.py の --zoom に --data を付けて書き出した type: "panel" の値。コンクリートの縁は含まない)。
 */
const moduleOf: Record<string, { code: string; sign: string; film: Pt[] }> = {
  ABOUT: { code: "H08", sign: "CUBE", film: [[31.56, 28.13], [15.02, 24.66], [22.23, 10.36], [38.24, 13.06]] },
  COURSE: { code: "H07", sign: "STAIRS", film: [[31.04, 28.94], [6.67, 22.93], [14.29, 7.97], [38.32, 12.54]] },
  WORKS: { code: "H06", sign: "PLAY", film: [[30.6, 28.89], [17.69, 25.14], [24.69, 10.1], [37.76, 12.82]] },
  MEMBERS: { code: "H05", sign: "PLAYER", film: [[30.36, 29.42], [-0.32, 17.18], [6.26, 3.13], [37.81, 12.71]] },
  NEWS: { code: "H04", sign: "MESSAGE", film: [[30.46, 28.35], [21.77, 23.72], [27.77, 10.21], [36.89, 13.92]] },
  JOIN: { code: "H03", sign: "PLUS", film: [[30.44, 28.41], [14.16, 17.21], [19.53, 4.68], [36.77, 14.19]] },
};

/**
 * セクションの見出し。日本語を太く大きく置き、英語は横に小さく添える(飾りなので読み上げからは外す)。
 * 見出しの行とリンクは、トップでパネルから飛び出した走者が乗れる足場(data-ledge。PageRun.tsx)
 */
export function SectionHead({
  ja,
  en,
  href,
  linkLabel,
  invert = false,
  id,
}: {
  ja: string;
  /** 横に小さく添える英語(WORKS、NEWS など) */
  en: string;
  href?: string;
  linkLabel?: string;
  invert?: boolean;
  id?: string;
}) {
  return (
    <div data-ledge className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <h2 id={id} className={`flex flex-wrap items-baseline gap-x-3.5 text-4xl font-extrabold leading-tight sm:text-5xl ${invert ? "text-white" : "text-ink"}`}>
        {ja}
        <span className={`font-label text-lg font-bold tracking-wide sm:text-xl ${invert ? "text-fun-yellow" : "text-muted"}`} aria-hidden="true">
          {en}
        </span>
      </h2>
      {href && (
        <Link href={href} data-ledge className="hit group relative flex items-center gap-2 px-1 text-[15px] font-bold underline underline-offset-4 hover:bg-fun-yellow hover:text-on-yellow">
          {linkLabel}
          <Arrow />
        </Link>
      )}
    </div>
  );
}

/** ページの中の小見出し */
export function SubHead({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mb-6 border-b-2 border-ink pb-3 text-2xl font-extrabold leading-snug sm:text-3xl">
      {children}
    </h2>
  );
}

/**
 * 各ページのいちばん上の見出し。トップのヒーローと同じ組み方の、背の低い 1 枚。
 * そのページの箱に寄った写真を左上に置き、箱の穴あきパネルに黄色いフィルムを貼って「いまここ」を示す。
 * ページ名は、メニューと同じ日本語を太く大きく出し、下に英語を小さく添える(site.ts の navItems)。
 * 読み込むと、写真 → フィルム → ページ名 → 説明文の順に出る(ヒーローと同じ動き)。黄色いフィルムと黄色い札は、横から広げずにその場でフェードインする
 */
export function PageHeading({ en, lead }: { en: (typeof navItems)[number]["en"]; lead?: ReactNode }) {
  const mod = moduleOf[en];
  const label = navItems.find((item) => item.en === en)!.label;
  const photo = `zoom-${en.toLowerCase()}` as PhotoName;

  return (
    <header className="stage page-head -mt-16 bg-linear-to-b from-sky via-sky to-paper">
      <StageMotion />
      <StackPhoto name={photo} sizes="(min-width: 1024px) 72vw, 125vw" eager className="page-photo depth a-build" style={BUILDING} />
      <svg className="page-photo tint depth a-build pointer-events-none" style={BUILDING} viewBox="0 0 100 62.5" aria-hidden="true">
        <polygon className="a-fade" style={d(650)} points={mod.film.map((p) => p.join(",")).join(" ")} fill="var(--color-fun-yellow)" />
      </svg>

      <h1 className="page-word depth font-extrabold text-ink" style={WORD}>
        <span className="a-up block" style={d(350)}>
          {label}
        </span>
        <span className="a-fade page-word-en block font-label font-bold text-ink-2" style={d(550)} aria-hidden="true">
          {en}
        </span>
      </h1>

      {lead && (
        <div className="page-copy">
          <p className="a-rise max-w-xl font-medium leading-relaxed text-ink lg:text-[clamp(1rem,1.3cqw,1.25rem)]" style={d(700)}>
            {lead}
          </p>
        </div>
      )}
    </header>
  );
}
