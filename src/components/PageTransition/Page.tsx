import React from 'react';
import { motion } from 'framer-motion';
import { PAGE_TRANSITIONS } from '../../animations/variants';
import type { PageId } from '../../lib/router';
import { NAV_ITEMS, navIndex } from '../../data/navigation';
import { hrefFor } from '../../lib/router';
import { AnimatedText } from '../AnimatedText/AnimatedText';
import { Icon } from '../Icons';

interface PageProps {
  id: PageId;
  children: React.ReactNode;
  /** Remove the default top/bottom padding (used by the full-bleed hero). */
  bare?: boolean;
  /** Show the "next page" link at the bottom. */
  showNext?: boolean;
}

/**
 * Wraps every page: applies the page's own enter/exit personality and adds a
 * "continue to next page" footer link so the whole site reads as one journey.
 */
export const Page: React.FC<PageProps> = ({ id, children, bare = false, showNext = true }) => {
  const i = navIndex(id);
  const next = NAV_ITEMS[(i + 1) % NAV_ITEMS.length];

  return (
    <motion.main
      id="main"
      tabIndex={-1}
      variants={PAGE_TRANSITIONS[id]}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`relative outline-none ${bare ? '' : 'pt-28 sm:pt-32 pb-16'}`}
      style={{ transformOrigin: '50% 30vh' }}
    >
      {children}
      {showNext && next.id !== 'home' && (
        <div className="mx-auto max-w-6xl px-5 sm:px-8 mt-24">
          <a
            href={hrefFor(next.id)}
            className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl surface px-6 py-7 sm:px-10 sm:py-9 transition-colors hover:border-white/40"
          >
            <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.06),rgb(255_255_255/0.05),transparent)] transition-transform duration-1000 ease-[var(--ease-premium)] group-hover:translate-x-full" />
            <span>
              <span className="eyebrow block mb-2">Next · {next.index}</span>
              <span className="font-display text-2xl sm:text-4xl font-semibold text-fg">{next.label}</span>
            </span>
            <span className="grid h-12 w-12 sm:h-14 sm:w-14 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:border-white group-hover:rotate-[-45deg]">
              <Icon name="ArrowRight" className="h-5 w-5" />
            </span>
          </a>
        </div>
      )}
    </motion.main>
  );
};

interface HeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  /** Words in the title that get the gradient treatment. */
  highlight?: string[];
  subtitle?: string;
  align?: 'left' | 'center';
}

/** Big animated page heading used at the top of every page except Home. */
export const PageHeader: React.FC<HeaderProps> = ({ index, eyebrow, title, highlight = [], subtitle, align = 'left' }) => (
  <header className={`mx-auto max-w-6xl px-5 sm:px-8 mb-14 sm:mb-20 ${align === 'center' ? 'text-center' : ''}`}>
    <motion.div
      initial={{ opacity: 0, x: align === 'center' ? 0 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={`flex items-center gap-3 mb-5 ${align === 'center' ? 'justify-center' : ''}`}
    >
      <span className="font-mono text-xs text-soft">{index}</span>
      <span className="h-px w-10 bg-gradient-to-r from-white to-white/10" />
      <span className="eyebrow">{eyebrow}</span>
    </motion.div>
    <AnimatedText
      as="h1"
      text={title}
      delay={0.15}
      className="font-display text-[2.7rem] leading-[1] sm:text-6xl lg:text-[5.25rem] font-extrabold tracking-[-0.045em]"
      wordClassName={(w) => (highlight.includes(w) ? 'text-gradient' : 'text-[#6e6e6e]')}
    />
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45 }}
        className={`mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted ${align === 'center' ? 'mx-auto' : ''}`}
      >
        {subtitle}
      </motion.p>
    )}
  </header>
);
