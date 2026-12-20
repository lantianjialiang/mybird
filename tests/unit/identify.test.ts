import { test, expect } from 'vitest';
import { identify, type Query } from '../../src/lib/identify';
const bird = {
  sizeClass: 's',
  colors: ['橙', '红'],
  habitats: ['湿地'],
  monthsPresent: [12],
  regions: ['北京'],
  priority: 'P0',
  difficulty: 1,
  nameZh: '乙',
} as Parameters<typeof identify>[0][number];
test.each<[Query, number | undefined]>([
  [{}, undefined],
  [{ size: 's' }, 3],
  [{ size: 'm' }, 1],
  [{ size: 'xl' }, -2],
  [{ colors: ['红', '橙'] }, 4],
  [{ month: 1 }, undefined],
  [{ month: 1, size: 's' }, -2],
  [{ month: 12 }, 3],
  [{ region: '北京', habitat: '湿地' }, 3],
])('条件 %j', (q, n) => expect(identify([bird], q)[0]?.score).toBe(n));
test('同分排序', () =>
  expect(
    identify([bird, { ...bird, nameZh: '甲' }, { ...bird, nameZh: '丙', priority: 'P1' }], {
      month: 12,
    }).map((x) => x.b.nameZh),
  ).toEqual(['甲', '乙', '丙']));
