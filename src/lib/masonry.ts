import type { Aspect } from "@/content/portfolio";

const heightOf: Record<Aspect, number> = { "9:16": 16 / 9, "4:5": 5 / 4, "1:1": 1, "16:9": 9 / 16 };

/** Greedy masonry: each item goes to the currently shortest column, keeping order within a column. */
export function balance<T extends { aspect: Aspect }>(items: T[], n: number): T[][] {
  const cols: T[][] = Array.from({ length: n }, () => []);
  const h: number[] = Array(n).fill(0);
  for (const v of items) {
    const i = h.indexOf(Math.min(...h));
    cols[i].push(v);
    h[i] += heightOf[v.aspect] + 0.12;
  }
  return cols;
}
