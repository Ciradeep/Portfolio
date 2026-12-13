import React, { Suspense, lazy, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { GradientBackground } from './components/GradientBackground/GradientBackground';
import { NAV_ITEMS, navIndex } from './data/navigation';
import { PERSONAL_INFO } from './data/personalInfo';
import { useRoute, type PageId } from './lib/router';
import { useIdleMount, usePrefersReducedMotion } from './lib/hooks';

/* Code-split every page; Home is requested first by the initial route. */
const loaders = {
  home: () => import('./pages/Home/Home'),
  about: () => import('./pages/About/About'),
  skills: () => import('./pages/Skills/Skills'),
  projects: () => import('./pages/Projects/Projects'),
  profiles: () => import('./pages/CodingProfiles/CodingProfiles'),
  achievements: () => import('./pages/Achievements/Achievements'),
  articles: () => import('./pages/Articles/Articles'),
  resume: () => import('./pages/Resume/Resume'),
  contact: () => import('./pages/Contact/Contact'),
} satisfies Record<PageId, () => Promise<{ default: React.ComponentType<{ param?: string }> }>>;

const PAGES = Object.fromEntries(Object.entries(loaders).map(([k, load]) => [k, lazy(load)])) as Record<
  PageId,
  React.LazyExoticComponent<React.ComponentType<{ param?: string }>>
>;

const ParticleBackground = lazy(() => import('./components/ParticleBackground/ParticleBackground'));

const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-white/30 via-white to-white/30" />;
};

const PageFallback: React.FC = () => (
  <div className="grid min-h-[100svh] place-items-center" aria-busy="true" aria-label="Loading page">
    <motion.span
      className="h-10 w-10 rounded-full border-2 border-white/40 border-t-white"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
  </div>
);

export const App: React.FC = () => {
  const route = useRoute();
  const reduced = usePrefersReducedMotion();
  const idle = useIdleMount(1200);
  const nav = NAV_ITEMS[navIndex(route.page)];
  const Current = PAGES[route.page];

  // Title per page.
  useEffect(() => {
    document.title = route.page === 'home' ? `${PERSONAL_INFO.name} | ${PERSONAL_INFO.role}` : `${nav.label} · ${PERSONAL_INFO.name}`;
  }, [route.page, nav.label]);

  // Warm the other page chunks once the browser is idle so navigation is instant.
  useEffect(() => {
    if (idle) Object.values(loaders).forEach((load) => void load());
  }, [idle]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="noise relative min-h-[100svh] overflow-x-clip">
        <GradientBackground variant={navIndex(route.page)} />
        {idle && !reduced && (
          <Suspense fallback={null}>
            <ParticleBackground />
          </Suspense>
        )}
        <ScrollProgress />
        <Navbar active={route.page} />

        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
            document.getElementById('main')?.focus({ preventScroll: true });
          }}
        >
          <Suspense key={route.key} fallback={<PageFallback />}>
            <Current param={route.param} />
          </Suspense>
        </AnimatePresence>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
