import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// PS_CONTENT lets a test point at content that must fail the build.
const root = process.env.PS_CONTENT ?? (process.env.PS_FIXTURE === '1' ? './tests/fixtures/content' : './src/content');
const load = (name: string) => glob({ pattern: '*.md', base: `${root}/${name}` });

const base = {
  title: z.string().min(1),
  description: z.string().min(1).max(160),
  date: z.coerce.date(),
  lang: z.enum(['th', 'en']),
  draft: z.boolean(),
};

const blog = defineCollection({
  loader: load('blog'),
  schema: ({ image }) => z
    .strictObject({
      ...base,
      category: z.enum(['life', 'travel', 'food', 'tech', 'research']),
      cover: image().optional(),
      coverAlt: z.string().min(1).optional(),
      originalUrl: z.url({ protocol: /^https$/ }).optional(),
    })
    .refine((p) => !p.cover || p.coverAlt, { message: 'cover needs coverAlt', path: ['coverAlt'] }),
});

const books = defineCollection({ loader: load('books'), schema: z.strictObject({ ...base, author: z.string().min(1) }) });
const events = defineCollection({ loader: load('events'), schema: z.strictObject(base) });

export const collections = { blog, books, events };
