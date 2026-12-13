import { useSyncExternalStore } from 'react';

/**
 * Tiny hash router. Hash URLs keep deep links working on GitHub Pages
 * (no server rewrites needed) without adding a routing dependency.
 *   #/            -> home
 *   #/projects    -> projects
 *   #/projects/id -> project detail
 */
export const PAGE_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'profiles',
  'achievements',
  'articles',
  'resume',
  'contact',
] as const;

export type PageId = (typeof PAGE_IDS)[number];

export interface Route {
  page: PageId;
  param?: string;
  /** Stable key for AnimatePresence. */
  key: string;
}

const parse = (hash: string): Route => {
  const [rawPage, param] = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const page = (PAGE_IDS as readonly string[]).includes(rawPage) ? (rawPage as PageId) : 'home';
  return { page, param: page === rawPage ? param : undefined, key: `${page}/${page === rawPage ? param ?? '' : ''}` };
};

let current = parse(window.location.hash);
const listeners = new Set<() => void>();

window.addEventListener('hashchange', () => {
  current = parse(window.location.hash);
  listeners.forEach((l) => l());
});

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const useRoute = () => useSyncExternalStore(subscribe, () => current);

export const hrefFor = (page: PageId, param?: string) => (page === 'home' ? '#/' : `#/${page}${param ? `/${param}` : ''}`);

export const navigate = (page: PageId, param?: string) => {
  window.location.hash = hrefFor(page, param);
};
