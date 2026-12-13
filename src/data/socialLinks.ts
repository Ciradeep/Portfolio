import { PERSONAL_INFO } from './personalInfo';

export type SocialId = 'github' | 'linkedin' | 'leetcode' | 'hackerrank' | 'email';

export interface SocialLink {
  id: SocialId;
  label: string;
  handle: string;
  /** Empty string = not added yet. Links with no URL are hidden automatically. */
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'github', label: 'GitHub', handle: '@Ciradeep', url: 'https://github.com/Ciradeep' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'ciradeep-us', url: 'https://linkedin.com/in/ciradeep-us-74ba1831a' },
  { id: 'leetcode', label: 'LeetCode', handle: 'Ciradeep_11', url: 'https://leetcode.com/u/Ciradeep_11/' },
  { id: 'hackerrank', label: 'HackerRank', handle: 'ciradeepapril', url: 'https://www.hackerrank.com/profile/ciradeepapril' },
  { id: 'email', label: 'Email', handle: PERSONAL_INFO.email, url: `mailto:${PERSONAL_INFO.email}` },
];

export const GITHUB_USERNAME = 'Ciradeep';

export const getSocial = (id: SocialId) => SOCIAL_LINKS.find((s) => s.id === id);
export const activeSocials = () => SOCIAL_LINKS.filter((s) => s.url);
