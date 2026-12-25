import { existsSync } from 'node:fs';

const fixture = process.env.PS_FIXTURE === '1';
const publicDir = fixture ? 'tests/fixtures/public' : 'public';

/** Leave a value empty and the site hides whatever depends on it. */
export const SITE = {
  name: 'PS Stories',
  tagline: 'Tech, Travel & Life',
  owner: 'Phisinee Sagulvanitchaporn',
  description: 'What I learn through technology, travel, food and books.',
  // The address people should write to.
  email: fixture ? 'hello@example.com' : 'sagulvanitc.phisinee@outlook.com',
  // The full https:// address of the donation page.
  donateUrl: fixture ? 'https://example.com/donate' : 'https://ko-fi.com/ps_beau',
};

export const SOCIALS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/phisinee-sagulvanitchaporn/' },
  { name: 'Instagram', url: 'https://www.instagram.com/baby_beaubaby/' },
  { name: 'Facebook', url: 'https://www.facebook.com/phisinees/' },
  { name: 'GitHub', url: 'https://github.com/beaubaby' },
];

/** Put the PDF in public/files with this exact name and its link appears. */
const file = (name: string) => (existsSync(`${publicDir}/files/${name}`) ? `files/${name}` : '');
export const CV = file('cv.pdf');
export const SUCCESS_STORIES = file('success-stories.pdf');

/** Awards show on the About page once this list has an entry. */
export const AWARDS: { title: string; year: number }[] = [];

/** The sections of the site. `about` describes one on Home and on its own page; `noun` words the note on an empty page. */
export const CATEGORIES = {
  tech: { label: 'Tech', noun: 'tech post', about: 'What I’m learning, working on, or researching.' },
  travel: { label: 'Travel', noun: 'travel post', about: 'The places I visit and the moments I want to remember.' },
  food: { label: 'Food', noun: 'food post', about: 'Cafés, local favorites, comfort meals, and new discoveries.' },
  books: { label: 'Books', noun: 'book post', about: 'Summaries and reflections on what I read.' },
  life: { label: 'Life', noun: 'life post', about: 'Life experience and the lessons in it.' },
} as const;
export type Category = keyof typeof CATEGORIES;
/** These sit under Blog even before they have a post. Any other category appears with its first post. */
export const ALWAYS_SHOWN: Category[] = ['tech', 'travel', 'food', 'books'];

export const RESEARCH = { label: 'Research', noun: 'research note', about: 'Research recaps, notes, and ideas that stay with me.' };
