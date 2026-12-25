import { existsSync } from 'node:fs';

const fixture = process.env.PS_FIXTURE === '1';
const publicDir = fixture ? 'tests/fixtures/public' : 'public';

/** Leave a value empty and the site hides whatever depends on it. */
export const SITE = {
  name: 'PS Stories',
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

export const CATEGORIES = {
  life: 'Life',
  travel: 'Travel',
  food: 'Food',
  tech: 'Tech',
  research: 'Research',
} as const;
export type Category = keyof typeof CATEGORIES;
