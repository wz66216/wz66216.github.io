import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    title_en: z.string().optional(),
    date: z.date(),
    category: z.enum(['物理', '量化', '音乐', '随笔']),
    stage: z.enum(['seedling', 'budding', 'evergreen']).default('budding'),
    description: z.string(),
    description_en: z.string().optional(),
  }),
});

export const collections = { blog };
