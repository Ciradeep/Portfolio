import type { PageId } from '../lib/router';

export interface NavItem {
  id: PageId;
  label: string;
  /** Number shown in the mobile menu and page eyebrow. */
  index: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', index: '00', icon: 'Home' },
  { id: 'about', label: 'About', index: '01', icon: 'User' },
  { id: 'skills', label: 'Skills', index: '02', icon: 'Layers' },
  { id: 'projects', label: 'Projects', index: '03', icon: 'FolderGit2' },
  { id: 'profiles', label: 'Profiles', index: '04', icon: 'Terminal' },
  { id: 'achievements', label: 'Achievements', index: '05', icon: 'Trophy' },
  { id: 'articles', label: 'Articles', index: '06', icon: 'PenLine' },
  { id: 'resume', label: 'Resume', index: '07', icon: 'FileText' },
  { id: 'contact', label: 'Contact', index: '08', icon: 'Send' },
];

export const navIndex = (id: PageId) => NAV_ITEMS.findIndex((n) => n.id === id);
