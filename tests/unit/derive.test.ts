import { it, expect } from 'vitest';
import { derive, type Bird } from '../../src/lib/derive';
it('排除草稿、按月排序、按科分组', () => {
  const b = (id: string, difficulty: number, draft = false) =>
    ({
      id,
      data: { draft, priority: 'P0', difficulty, familyZh: '甲', monthsPresent: [2], images: [] },
    }) as unknown as Bird;
  const result = derive([b('a', 2), b('b', 1), b('c', 1, true)]);
  expect(result.birdsByMonth[2].map((x) => x.id)).toEqual(['b', 'a']);
  expect(result.birdsByMonth[1]).toEqual([]);
  expect(result.familyIndex.甲).toHaveLength(2);
  expect(result.birdsIndex[0].slug).toBe('b');
});
