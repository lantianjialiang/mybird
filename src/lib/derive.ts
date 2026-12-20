import type { CollectionEntry } from 'astro:content';
export type Bird = CollectionEntry<'birds'>;
export function derive(input: Bird[]) {
  const birds = input
    .filter((b) => !b.data.draft)
    .sort(
      ({ data: a }, { data: b }) =>
        a.priority.localeCompare(b.priority) ||
        a.difficulty - b.difficulty ||
        a.nameZh.localeCompare(b.nameZh, 'zh-CN'),
    );
  const birdsByMonth = Array.from({ length: 13 }, (_, m) =>
    birds.filter((b) => b.data.monthsPresent.includes(m)),
  );
  const familyIndex = Object.groupBy(birds, (b) => b.data.familyZh);
  const birdsIndex = birds.map(
    ({
      id: slug,
      data: {
        nameZh,
        nameSci,
        status,
        sizeClass,
        colors,
        habitats,
        regions,
        monthsPresent,
        summary,
        difficulty,
        priority,
        beginnerFriendly,
        images,
        protection,
      },
    }) => ({
      slug,
      nameZh,
      nameSci,
      status,
      sizeClass,
      colors,
      habitats,
      regions,
      monthsPresent,
      summary,
      difficulty,
      priority,
      beginnerFriendly,
      thumb: images[0]?.src.src ?? null,
      protection,
    }),
  );
  return { birds, birdsByMonth, familyIndex, birdsIndex };
}
