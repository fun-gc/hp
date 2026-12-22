import Link from "next/link";
import { todayInJapan } from "@/lib/date";
import { navItems, site } from "@/lib/site";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-ink text-white">
      <div className="wrap relative grid gap-12 py-14 lg:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <LogoMark className="size-9" />
            <span className="font-poster text-[1.75rem] font-bold leading-none tracking-[0.03em]">{site.name}</span>
          </div>
          <p className="text-sm leading-relaxed text-white/80">
            {site.university} ゲーム制作サークル
            <br />
            FUNGC({site.fullName})
          </p>
          <p className="text-sm text-white/80">
            お問い合わせ:{" "}
            <a href={`mailto:${site.email}`} className="hit relative underline underline-offset-4 hover:bg-fun-yellow hover:text-ink">
              {site.email}
            </a>
          </p>
        </div>

        {/* メニュー。1 行の高さを 44px にして、指でも押しやすくする */}
        <nav aria-label="フッターメニュー">
          <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group flex min-h-11 items-center text-[15px] font-bold text-white/90 hover:text-white">
                  <span className="px-0.5 transition-colors group-hover:bg-fun-yellow group-hover:text-ink">{item.label}</span>
                </Link>
              </li>
            ))}
            <li>
              <a href={site.social.x} className="flex min-h-11 items-center gap-2 text-[15px] font-bold text-white/90 hover:text-white" target="_blank" rel="noreferrer">
                X
                <span className="text-xs text-white/60" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.social.github}
                className="flex min-h-11 items-center gap-2 text-[15px] font-bold text-white/90 hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <span className="text-xs text-white/60" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="relative border-t border-white/15">
        <p className="wrap py-4 text-xs text-white/60">© {todayInJapan().slice(0, 4)} FUNGC</p>
      </div>
    </footer>
  );
}
