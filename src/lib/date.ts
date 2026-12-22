// サイトの日付はどれも日本時間で決める。ビルドする Cloudflare や GitHub Actions のサーバーは UTC なので、
// new Date().toISOString() のまま日付を取ると、日本時間の 0〜9 時には前の日になってしまう。
// ブラウザで使っても、閲覧する人の端末のタイムゾーンには左右されない。
// (src/lib/date.test.mjs と bot/calendar/board.mjs から Node でそのまま読むので、このファイルはほかのファイルを import しない。
//  @/ や拡張子なしの import、enum などの TypeScript だけの書き方は Node で読めない)

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 日本時間で見た日付を "YYYY-MM-DD" で返す。now を省くと今 */
export function todayInJapan(now: Date = new Date()): string {
  return new Date(now.getTime() + JST_OFFSET_MS).toISOString().slice(0, 10);
}

/** 予定のうち、日本時間の今日より前のもの(終わった日の予定)を外す。今日の予定は残す。now を省くと今 */
export function upcomingEvents<T extends { date: string }>(events: T[], now: Date = new Date()): T[] {
  const today = todayInJapan(now);
  return events.filter((e) => e.date >= today);
}

export const weekdays = ["日", "月", "火", "水", "木", "金", "土"] as const;

/** 予定の日付("YYYY-MM-DD")を「10月21日(水)」にする */
export function monthDay(date: string): string {
  const [, m, d] = date.split("-").map(Number);
  return `${m}月${d}日(${weekdays[new Date(`${date}T00:00:00Z`).getUTCDay()]})`;
}

/** お知らせの日付を「2026年10月21日」にする(Markdown の date は UTC の 0 時として読まれる) */
export function fullDate(date: Date): string {
  return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
}
