import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';
import { STATUS, SIZE, COLORS, HABITATS, REGIONS } from './content/enums';

const month = z.number().int().min(1).max(12);

const birds = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/birds' }),
  schema: ({ image }) =>
    z.object({
      nameZh: z.string(),
      nameEn: z.string(),
      nameSci: z.string().regex(/^[A-Z][a-z]+( [a-z]+){1,2}$/),
      taxonomyNote: z.string().optional(), // 如“旧称大山雀；学名随 IOC”
      aliases: z.array(z.string()).default([]),
      familyZh: z.string(),
      familyLatin: z.string().regex(/^[A-Z][a-z]+idae$/),

      status: z.array(z.enum(STATUS)).min(1),
      statusNote: z.string().optional(), // 如“山区夏候，平原多见于迁徙季”
      sizeClass: z.enum(SIZE),
      lengthCm: z.tuple([z.number(), z.number()]).optional(),
      sizeRef: z.string(), // 如“比麻雀大一圈，与乌鸫相当”
      colors: z.array(z.enum(COLORS)).min(1).max(3),
      habitats: z.array(z.enum(HABITATS)).min(1),
      regions: z.array(z.enum(REGIONS)).min(1),
      monthsPresent: z.array(month).min(1), // 北方基线下可见月份
      bestMonths: z.array(month).default([]),

      protection: z.enum(['none', 'national-1', 'national-2']).default('none'),
      difficulty: z.number().int().min(1).max(3), // 1 容易 2 中等 3 较难
      beginnerFriendly: z.boolean().default(false),
      priority: z.enum(['P0', 'P1', 'P2']),

      summary: z.string().max(80), // 一句话卡片文案
      idFeatures: z.array(z.string()).min(3).max(6),
      lookalikes: z.array(z.object({ slug: z.string(), diff: z.string() })).default([]),
      voice: z
        .object({
          text: z.string(), // 文字描述叫声，不得逐字抄录他人拟声描述
          xenoCantoUrl: z.url().optional(),
        })
        .optional(),
      siteSlugs: z.array(z.string()).default([]), // 关联 sites 的 slug

      images: z
        .array(
          z.object({
            src: image(),
            alt: z.string().min(8),
            caption: z.string().optional(),
            credit: z.string(), // 作者
            license: z.enum(['CC0', 'PD', 'CC-BY', 'CC-BY-SA', 'OWN']),
            sourceUrl: z.url().optional(),
            licenseName: z.string().optional(),
            licenseUrl: z.url().optional(),
          }),
        )
        .default([]),

      sources: z.array(z.object({ title: z.string(), url: z.url().optional() })).default([]),
      verified: z.boolean().default(false),
      draft: z.boolean().default(false),
      updatedAt: z.coerce.date(),
    }),
});
const sites = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/sites' }),
  schema: z.object({
    nameZh: z.string(),
    province: z.enum(REGIONS),
    city: z.string(),
    type: z.enum(['城市公园', '湿地', '山地森林', '海滨', '湖泊水库', '草原', '自然保护区']),
    bestMonths: z.array(month).min(1),
    highlights: z.string().max(120),
    targetSpecies: z.array(z.string()).default([]), // birds slug，须存在
    seasonalSpecies: z
      .array(
        z.object({
          months: z.array(month).min(1),
          birds: z.array(z.string()).min(1),
        }),
      )
      .default([]),
    beginnerFriendly: z.boolean().default(false),
    access: z.enum(['免费', '收费', '需预约/许可', '视景区规定']).default('视景区规定'),
    description: z.string(), // 100–250 字，原创
    tips: z.array(z.string()).max(5).default([]),
    ethicsNote: z.string().optional(),
    officialUrl: z.url().optional(),
    sources: z.array(z.object({ title: z.string(), url: z.url().optional() })).default([]),
    verified: z.boolean().default(false),
    draft: z.boolean().default(false),
    updatedAt: z.coerce.date(),
  }),
});
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(80),
    order: z.number(),
    readingMinutes: z.number(),
    updatedAt: z.coerce.date(),
    draft: z.boolean(),
    verified: z.boolean().default(false),
  }),
});
const glossary = defineCollection({
  loader: file('src/content/glossary/terms.json'),
  schema: z.object({
    term: z.string(),
    pinyin: z.string().optional(),
    definition: z.string().max(100),
    related: z.array(z.string()).optional(),
    illustration: z.string().optional(),
    verified: z.boolean().default(false),
  }),
});
export const collections = { birds, sites, guides, glossary };
