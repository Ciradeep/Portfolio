import React from 'react';
import { NAV_ITEMS } from '../../data/navigation';
import { PERSONAL_INFO } from '../../data/personalInfo';
import { hrefFor } from '../../lib/router';
import { SocialLinks } from '../SocialLinks/SocialLinks';

const YEAR = new Date().getFullYear();

export const Footer: React.FC = () => (
  <footer className="relative mt-10 border-t border-white/[0.06]">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_auto]">
      <div>
        <a href={hrefFor('home')} className="font-display text-2xl font-semibold text-fg">
          {PERSONAL_INFO.name}
          <span className="text-fg">.</span>
        </a>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{PERSONAL_INFO.availability}</p>
        <a href={`mailto:${PERSONAL_INFO.email}`} className="mt-4 inline-block font-mono text-sm text-soft hover:text-white transition-colors">
          {PERSONAL_INFO.email}
        </a>
      </div>
      <nav aria-label="Footer">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
          {NAV_ITEMS.map((n) => (
            <li key={n.id}>
              <a href={hrefFor(n.id)} className="text-muted transition-colors hover:text-fg">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <SocialLinks size="sm" emailToContact className="md:justify-end md:self-start" />
    </div>
    <div className="border-t border-white/[0.05] py-6 text-center font-mono text-xs text-muted/70">
      © {YEAR} {PERSONAL_INFO.name} · Built with React, Three.js & Framer Motion
    </div>
  </footer>
);
