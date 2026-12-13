import { useEffect, useState } from 'react';

export interface GithubUser {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  avatar_url: string;
  html_url: string;
}

export interface GithubRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

interface State {
  status: 'loading' | 'ready' | 'error';
  user?: GithubUser;
  repos?: GithubRepo[];
}

const TTL = 60 * 60 * 1000; // 1 hour — the unauthenticated API allows 60 requests/hour per visitor.

/**
 * Live public data from the official GitHub REST API, cached in
 * sessionStorage. Falls back gracefully (status 'error') when rate-limited or
 * offline so the page can show static information instead.
 */
const readCache = (key: string): State | null => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(key) ?? 'null');
    if (cached && Date.now() - cached.at < TTL) return { status: 'ready', user: cached.user, repos: cached.repos };
  } catch {
    /* ignore bad cache */
  }
  return null;
};

export const useGithub = (username: string): State => {
  const [state, setState] = useState<State>(() => readCache(`gh:${username}`) ?? { status: 'loading' });

  useEffect(() => {
    const key = `gh:${username}`;
    if (readCache(key)) return;

    const ctrl = new AbortController();
    const opts = { signal: ctrl.signal, headers: { Accept: 'application/vnd.github+json' } };
    Promise.all([
      fetch(`https://api.github.com/users/${username}`, opts).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
      fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`, opts).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    ])
      .then(([user, repos]: [GithubUser, GithubRepo[]]) => {
        const own = repos.filter((r) => !r.fork);
        sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), user, repos: own }));
        setState({ status: 'ready', user, repos: own });
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') setState({ status: 'error' });
      });
    return () => ctrl.abort();
  }, [username]);

  return state;
};
