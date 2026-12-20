import { birds, sites } from './data';

export const xianSites = sites.filter(
  ({ data }) => data.province === '陕西' && data.city === '西安',
);
export const xianSiteIds = new Set(xianSites.map(({ id }) => id));
export function xianMonth(month: number) {
  const locations = xianSites.filter(
    ({ data }) =>
      data.bestMonths.includes(month) ||
      data.seasonalSpecies.some((record) => record.months.includes(month)),
  );
  const ids = new Set(
    locations.flatMap(({ data }) =>
      data.seasonalSpecies.length
        ? data.seasonalSpecies
            .filter((record) => record.months.includes(month))
            .flatMap((record) => record.birds)
        : data.targetSpecies,
    ),
  );
  return { locations, species: birds.filter(({ id }) => ids.has(id)) };
}
