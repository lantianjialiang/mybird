import { SIZE } from '../content/enums';
import type { derive } from './derive';
type Item = ReturnType<typeof derive>['birdsIndex'][number];
export type Query = {
  size?: string;
  colors?: string[];
  month?: number;
  region?: string;
  habitat?: string;
};
export function identify(birds: Item[], q: Query) {
  if (!(q.size || q.colors?.length || q.month || q.region || q.habitat)) return [];
  return birds
    .map((b) => {
      let score = 0;
      const reasons: string[] = [];
      function add(n: number, label: string) {
        score += n;
        if (n > 0) reasons.push(label);
      }
      if (q.size) {
        const distance = Math.abs(SIZE.indexOf(b.sizeClass) - SIZE.findIndex((x) => x === q.size));
        add([3, 1][distance] ?? -2, distance ? '体型相邻' : '体型符合');
      }
      for (const c of q.colors ?? []) if (b.colors.some((x) => x === c)) add(2, c);
      if (b.habitats.some((x) => x === q.habitat)) add(2, q.habitat!);
      if (q.month) add(b.monthsPresent.includes(q.month) ? 3 : -5, q.month + ' 月');
      if (b.regions.some((x) => x === q.region)) add(1, q.region!);
      return { b, score, reasons };
    })
    .filter((x) => x.score > -3)
    .sort(
      (x, y) =>
        y.score - x.score ||
        x.b.priority.localeCompare(y.b.priority) ||
        x.b.difficulty - y.b.difficulty ||
        x.b.nameZh.localeCompare(y.b.nameZh, 'zh-CN'),
    )
    .slice(0, 12);
}
