// トップの作品タイル(WorkTiles)の大きさの決め方。
// (src/lib/tiles.test.mjs から Node でそのまま読むので、このファイルはほかのファイルを import しない)

/** 大きいタイル(2 × 2 マス)を置く側(4 マスの行のとき)。undefined は小さいタイル(1 マス) */
export type TileSize = "left" | "right" | undefined;

/**
 * 作品の数から、先頭から順のタイルの大きさを決める。1 行は広い画面で 4 マス、狭い画面で 2 マス。
 * 大きいタイルは 4 マス分なので、その数を「作品数を 4 で割った余り」(割り切れるときは 4)にそろえると、
 * マスの合計が 4 の倍数になり、どちらの画面でも最後の行まで埋まる。
 * 大きいタイル 1 枚の横には小さいタイルを 4 枚置き、小さいタイルが足りないときは大きいタイルを 2 枚並べる。
 * 作品が 1 つか 3 つのときだけは埋めきれないので、すべて小さいタイルにする
 */
export function tileSizes(count: number): TileSize[] {
  if (count === 0 || count === 1 || count === 3) return Array<TileSize>(count).fill(undefined);
  let big = count % 4 || 4;
  let small = count - big;
  const sizes: TileSize[] = [];
  let side: "left" | "right" = "left";
  while (big > 0) {
    if (big % 2 === 1 || small >= big * 4) {
      sizes.push(side, undefined, undefined, undefined, undefined);
      small -= 4;
      big -= 1;
      side = side === "left" ? "right" : "left";
    } else {
      sizes.push("left", "right");
      big -= 2;
    }
  }
  return sizes.concat(Array<TileSize>(small).fill(undefined));
}
