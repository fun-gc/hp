import Link from "next/link";
import { Arrow } from "@/components/Poster";

export default function NotFound() {
  return (
    <div className="wrap flex flex-col items-start gap-5 py-28">
      <p className="text-2xl font-extrabold text-muted">404</p>
      <h1 className="text-3xl font-extrabold leading-snug sm:text-5xl">ページが見つかりません</h1>
      <p className="leading-relaxed text-ink-2">URL が変わったか、ページが削除された可能性があります。</p>
      <Link href="/" className="mt-3 flex items-center gap-2 bg-ink px-6 py-3 font-bold text-white transition-colors hover:bg-fun-yellow hover:text-ink">
        トップページへ戻る
        <Arrow />
      </Link>
    </div>
  );
}
