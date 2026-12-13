export interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
  /** ISO date, e.g. '2027-01-15'. */
  date?: string;
  readingTime?: string;
  /** Path under /public or an absolute URL. Optional: a generated cover is used otherwise. */
  thumbnail?: string;
  tags?: string[];
}

/*
 * No articles have been published yet, so this list is empty and the Articles
 * page shows clearly-labelled "coming soon" placeholders.
 *
 * To feature an article, add an entry like:
 *
 * {
 *   id: 'my-first-post',
 *   title: 'How I built LANTRA',
 *   description: 'One or two sentences about the article.',
 *   url: 'https://medium.com/@you/my-first-post',
 *   date: '2027-01-15',
 *   readingTime: '6 min read',
 *   tags: ['FastAPI', 'NLP'],
 * },
 */
export const ARTICLES: Article[] = [];
