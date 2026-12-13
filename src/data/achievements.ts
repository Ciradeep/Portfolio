export type AchievementCategory = 'Hackathon' | 'Certification' | 'Coding Milestone' | 'Experience';

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  category: AchievementCategory;
  /** Only shown when known. */
  date?: string;
  description: string;
  badge: string;
  icon: string;
  /** Optional verification link (e.g. HackerRank certificate URL). */
  url?: string;
}

/*
 * From the resume and the previous site. Dates are left empty where unknown.
 * TODO(Ciradeep): add dates / certificate URLs when you have them.
 */
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'samsung-hackathon',
    title: 'Final Round Shortlist',
    organization: 'Samsung Innovation Campus Hackathon',
    category: 'Hackathon',
    badge: 'Finalist',
    icon: 'Trophy',
    description:
      'Evaluated and shortlisted for the final round of the Samsung Innovation Campus Hackathon for developing an innovative technology solution.',
  },
  {
    id: 'leetcode-115',
    title: '115+ Problems Solved',
    organization: 'LeetCode',
    category: 'Coding Milestone',
    badge: '115+',
    icon: 'Code2',
    description: 'Solved more than 115 algorithmic problems on LeetCode, practising data structures, algorithms and complexity analysis.',
  },
  {
    id: 'hr-python-basic',
    title: 'Python (Basic)',
    organization: 'HackerRank',
    category: 'Certification',
    badge: 'Certified',
    icon: 'Award',
    description: 'Verified skill certification in Python fundamentals.',
  },
  {
    id: 'hr-sql-basic',
    title: 'SQL (Basic)',
    organization: 'HackerRank',
    category: 'Certification',
    badge: 'Certified',
    icon: 'Award',
    description: 'Verified skill certification in SQL querying fundamentals.',
  },
  {
    id: 'hr-sql-intermediate',
    title: 'SQL (Intermediate)',
    organization: 'HackerRank',
    category: 'Certification',
    badge: 'Certified',
    icon: 'Award',
    description: 'Verified skill certification in intermediate SQL: joins, aggregation and subqueries.',
  },
  {
    id: 'techuc-internship',
    title: 'Embedded Systems and IoT Intern',
    organization: 'TechUC Automation, Coimbatore',
    category: 'Experience',
    date: 'June 4–19, 2026',
    badge: 'Internship',
    icon: 'Cpu',
    description: 'Internship in embedded systems and IoT.',
  },
];
