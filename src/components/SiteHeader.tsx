"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { delay } from "@/lib/motion";
import { navItems, site } from "@/lib/site";
import { LogoMark } from "./Logo";
import { Arrow } from "./Poster";

const JOIN = "/join/";

/** children はヘッダーのすぐ下に出す帯(開催中の予定など) */
export function SiteHeader({ children }: { children?: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    // 背景は透かして後ろをぼかす。トップページでは、ヒーローの建物がこの下まで続いて見える。
    // ぼかしは header ではなく ::before に付ける。header に付けると、中のメニュー(#mobile-menu)のぼかしがページに効かなくなる
    <header className="sticky top-0 z-40 border-b border-ink/70 before:absolute before:inset-0 before:-z-10 before:bg-paper/70 before:backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="logo-spin flex h-11 items-center gap-3" onClick={() => setOpen(false)}>
          <LogoMark className="size-8" />
          <span className="font-poster text-[1.55rem] font-bold leading-none tracking-[0.03em]">{site.name}</span>
          <span className="hidden border-l border-ink/40 pl-3 text-xs font-bold leading-snug text-ink-2 xl:block">
            {site.university}
            <br />
            ゲーム制作サークル
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="メインメニュー">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  {/* data-nav: トップのヒーローで、同じ名前の箱が黄色く光る(globals.css の .mod-hit) */}
                  <Link
                    href={item.href}
                    data-nav={item.en}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-baseline gap-1.5 px-3 py-2 text-[15px] font-bold transition-colors ${
                      item.href === JOIN
                        ? // 入部案内だけは、いちばん押してほしい行き先なので黄色い札にする
                          `ml-2 bg-fun-yellow hover:bg-ink hover:text-paper ${active ? "underline decoration-2 underline-offset-[6px]" : ""}`
                        : active
                          ? "underline decoration-2 underline-offset-[6px]"
                          : "hover:bg-ink hover:text-paper"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 狭い画面でも、入部案内だけはメニューを開かずに押せるようにする */}
        <Link href={JOIN} className="hit press relative ml-auto whitespace-nowrap bg-fun-yellow px-3 py-1.5 text-sm font-extrabold lg:hidden" onClick={() => setOpen(false)}>
          入部案内
        </Link>
        <button
          type="button"
          className="-mr-2.5 flex h-11 items-center px-2.5 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-6 bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {children}

      {open && (
        // ページを押し下げず、上にかぶせて開く。地はヘッダーと同じく透かしてぼかす。画面より長いときは中だけ送る
        <nav
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header))] overflow-y-auto overscroll-contain border-y border-ink/70 bg-paper/70 backdrop-blur-md lg:hidden"
          aria-label="メインメニュー"
        >
          <ul className="wrap pb-4 pt-1">
            {navItems.map((item, i) => {
              const active = pathname.startsWith(item.href);
              return (
                // 開くと、上から順に 1 行ずつ出る
                <li key={item.href} className="a-rise [animation-duration:0.5s]" style={delay(i * 45)}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center justify-between border-b border-ink/20 py-3.5"
                  >
                    <span className={`px-1 text-xl font-extrabold ${active ? "marker" : ""}`}>{item.label}</span>
                    <Arrow />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
