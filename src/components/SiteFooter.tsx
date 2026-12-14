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
            <span className="font-poster text-2xl font-semibold tracking-[0.14em]">{site.name}</span>
          </div>
          <p className="font-mono text-xs leading-relaxed tracking-wider text-white/70">
            {site.fullName.toUpperCase()}
            <br />
            {site.universityEn.toUpperCase()}
          </p>
          <p className="font-mono text-xs tracking-wider text-white/70">
            CONTACT:{" "}
            <a href={`mailto:${site.email}`} className="hit relative text-sm underline underline-offset-4 hover:bg-fun-yellow hover:text-ink">
              {site.email}
            </a>
          </p>
        </div>

        {/* メニュー。1 行の高さを 44px にして、指でも押しやすくする */}
        <nav aria-label="フッターメニュー">
          <ul className="grid grid-cols-2 gap-x-12 sm:grid-cols-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group flex min-h-11 items-center font-mono text-sm tracking-[0.16em] text-white/85 hover:text-white">
                  <span className="px-0.5 transition-colors group-hover:bg-fun-yellow group-hover:text-ink">{item.en}</span>
                </Link>
              </li>
            ))}
            <li>
              <a href={site.social.x} className="flex min-h-11 items-center gap-2 font-mono text-sm tracking-[0.16em] text-white/85 hover:text-white" target="_blank" rel="noreferrer">
                X
                <span className="text-xs text-white/40" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.social.github}
                className="flex min-h-11 items-center gap-2 font-mono text-sm tracking-[0.16em] text-white/85 hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB
                <span className="text-xs text-white/40" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="relative border-t border-white/15">
        <p className="wrap py-4 font-mono text-xs tracking-[0.15em] text-white/50">© {todayInJapan().slice(0, 4)} FUNGC</p>
      </div>
    </footer>
  );
}
