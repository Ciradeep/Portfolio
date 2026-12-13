import type { Transition, Variants } from 'framer-motion';
import type { PageId } from '../lib/router';

export const EASE = [0.16, 1, 0.3, 1] as const;
export const spring: Transition = { type: 'spring', stiffness: 260, damping: 26, mass: 0.8 };

/** Children stagger in after the parent. */
export const stagger = (step = 0.08, delay = 0.1): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

/* ---------------------------------------------------------------------------
   Page transitions — each page has its own personality but they all share
   the same easing and stay under ~0.5s so navigation never feels slow.
--------------------------------------------------------------------------- */
const t = (d = 0.5): Transition => ({ duration: d, ease: EASE });

export const PAGE_TRANSITIONS: Record<PageId, Variants> = {
  // Fade + scale
  home: {
    initial: { opacity: 0, scale: 0.96, filter: 'blur(8px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: t(0.6), transitionEnd: { filter: 'none' } },
    exit: { opacity: 0, scale: 1.03, filter: 'blur(6px)', transition: t(0.3) },
  },
  // Slide + reveal (clip-path wipe)
  about: {
    initial: { opacity: 0, x: 60, clipPath: 'inset(0 0 0 12%)' },
    animate: { opacity: 1, x: 0, clipPath: 'inset(0 0 0 0%)', transition: t(0.55), transitionEnd: { clipPath: 'none' } },
    exit: { opacity: 0, x: -40, transition: t(0.28) },
  },
  // Staggered (content staggers inside; container is a quick lift)
  skills: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { ...t(0.45), when: 'beforeChildren' } },
    exit: { opacity: 0, y: -20, transition: t(0.25) },
  },
  // Depth + perspective
  projects: {
    initial: { opacity: 0, rotateX: 12, z: -160, y: 40, transformPerspective: 1200 },
    animate: { opacity: 1, rotateX: 0, z: 0, y: 0, transformPerspective: 1200, transition: t(0.65) },
    exit: { opacity: 0, rotateX: -6, z: -120, transformPerspective: 1200, transition: t(0.3) },
  },
  // Card-based: scale from slightly small
  profiles: {
    initial: { opacity: 0, scale: 0.94 },
    animate: { opacity: 1, scale: 1, transition: t(0.5) },
    exit: { opacity: 0, scale: 0.97, transition: t(0.25) },
  },
  // Rise up like a timeline
  achievements: {
    initial: { opacity: 0, y: 70 },
    animate: { opacity: 1, y: 0, transition: t(0.6) },
    exit: { opacity: 0, y: -30, transition: t(0.25) },
  },
  // Horizontal slide in from the left
  articles: {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0, transition: t(0.5) },
    exit: { opacity: 0, x: 40, transition: t(0.25) },
  },
  // Paper unfolding
  resume: {
    initial: { opacity: 0, rotateY: -10, x: 30, transformPerspective: 1400 },
    animate: { opacity: 1, rotateY: 0, x: 0, transformPerspective: 1400, transition: t(0.6) },
    exit: { opacity: 0, rotateY: 6, transformPerspective: 1400, transition: t(0.25) },
  },
  // Smooth fade with gradient reveal (circle clip)
  contact: {
    initial: { opacity: 0, clipPath: 'circle(30% at 50% 40%)' },
    animate: { opacity: 1, clipPath: 'circle(150% at 50% 40%)', transition: t(0.8), transitionEnd: { clipPath: 'none' } },
    exit: { opacity: 0, transition: t(0.25) },
  },
};
