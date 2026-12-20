import { getCollection } from 'astro:content';
import { derive } from './derive';
export const { birds, birdsByMonth, familyIndex, birdsIndex } = derive(
  await getCollection('birds'),
);
export const sites = await getCollection('sites', (s) => !s.data.draft);
export const guides = (await getCollection('guides', (s) => !s.data.draft)).sort(
  (a, b) => a.data.order - b.data.order,
);
