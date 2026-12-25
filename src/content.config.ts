import { defineCollection, type SchemaContext } from 'astro:content';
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

// Fields that a blog post and a research note share. zod's `refine` has to come last, so it is applied to each.
const article = (image: SchemaContext['image']) => ({
  ...base,
  cover: image().optional(),
  coverAlt: z.string().min(1).optional(),
  originalUrl: z.url({ protocol: /^https$/ }).optional(),
});
const coverHasAlt = (p: { cover?: unknown; coverAlt?: string }) => !p.cover || Boolean(p.coverAlt);
const coverError = { message: 'cover needs coverAlt', path: ['coverAlt'] };

const blog = defineCollection({
  loader: load('blog'),
  schema: ({ image }) => z
    .strictObject({
      ...article(image),
      category: z.enum(['tech', 'travel', 'food', 'books', 'life']),
      // Who wrote the book. Only for the books category, which requires it.
      author: z.string().min(1).optional(),
    })
    .refine(coverHasAlt, coverError)
    .refine((p) => (p.category === 'books') === Boolean(p.author), { message: 'books needs author, other categories do not take it', path: ['author'] }),
});

const research = defineCollection({
  loader: load('research'),
  schema: ({ image }) => z.strictObject(article(image)).refine(coverHasAlt, coverError),
});

const events = defineCollection({ loader: load('events'), schema: z.strictObject(base) });

export const collections = { blog, research, events };
