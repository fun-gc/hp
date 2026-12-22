// Works の見せ方の案(比べるための試作)。どれにするか決まったら、このフォルダ(src/app/works/lab)ごと消す
export const views = [
  { id: "now", mark: "今", name: "今のページ", note: "年度ごとに区切った 3 列のカード" },
  { id: "a", mark: "A", name: "すき間なし", note: "新しい順に、いちばん高い位置の空きへカードをはめていく。年度の区切りはなし" },
  { id: "b", mark: "B", name: "タイル", note: "画像だけを大小のタイルで敷き詰める。押すと説明と動画が開く" },
  { id: "c", mark: "C", name: "ライブラリ", note: "一覧から選ぶと、大きな画面に動画と説明が出る" },
  { id: "d", mark: "D", name: "年表", note: "1 行に 1 作品。左の年度がスクロールについてくる" },
] as const;
export type View = (typeof views)[number];
export type ViewId = View["id"];
