import { getCollection } from 'astro:content';
import { CATEGORIES, type Category } from '../config';

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) => b.data.date.valueOf() - a.data.date.valueOf();

export const getPosts = async () => (await getCollection('blog', (p) => !p.data.draft)).sort(newestFirst);
export const getBooks = async () => (await getCollection('books', (p) => !p.data.draft)).sort(newestFirst);
export const getEvents = async () => (await getCollection('events', (p) => !p.data.draft)).sort(newestFirst);

/** Only categories that have at least one published post. */
export const getUsedCategories = async () => {
  const used = new Set((await getPosts()).map((p) => p.data.category));
  return (Object.keys(CATEGORIES) as Category[]).filter((c) => used.has(c));
};

/** Prefix an internal path with the site's base, so links survive a repo rename. */
export const link = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
