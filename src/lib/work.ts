import type { Work } from "./schema";

// サムネイルは「自前の画像・GIF」→「YouTube のサムネイル」の順で使う
export function workPoster(work: Work) {
  return work.thumbnail ?? (work.youtubeId ? `https://i.ytimg.com/vi/${work.youtubeId}/hqdefault.jpg` : undefined);
}

// 一覧を区切る年度(4 月始まり)。1〜3 月に展示した作品は前の年度に入る。
// 月がない作品は、年をそのまま年度として扱う。
export function workFiscalYear(work: Pick<Work, "year" | "month">) {
  return work.month !== undefined && work.month < 4 ? work.year - 1 : work.year;
}
