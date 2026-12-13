import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { Page } from '../../components/PageTransition/Page';
import { AnimatedText } from '../../components/AnimatedText/AnimatedText';
import { ButtonLink } from '../../components/ui/Button';
import { SocialLinks } from '../../components/SocialLinks/SocialLinks';
import { Reveal } from '../../components/ui/Reveal';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { Icon } from '../../components/Icons';
import { EDUCATION, PERSONAL_INFO } from '../../data/personalInfo';
import { PROJECTS } from '../../data/projects';
import { hrefFor } from '../../lib/router';
import { useIdleMount, usePrefersReducedMotion } from '../../lib/hooks';
import { EASE, fadeUp, stagger } from '../../animations/variants';

const HeroScene = lazy(() => import('../../components/ThreeDScene/HeroScene'));

const STATS = [
  { value: '115+', label: 'LeetCode problems solved' },
  { value: '3', label: 'HackerRank certifications' },
  { value: EDUCATION.cgpa.split(' ')[0], label: 'CGPA · B.E. ECE' },
  { value: 'Finalist', label: 'Samsung Innovation Campus Hackathon' },
];

const RotatingTitle: React.FC = () => {
  const [i, setI] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % PERSONAL_INFO.titles.length), 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-gradient whitespace-nowrap"
        >
          {PERSONAL_INFO.titles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export const Home: React.FC = () => {
  const show3D = useIdleMount();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.2]);
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <Page id="home" bare>
      {/* ------------------------------------------------------------- HERO */}
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 opacity-60 md:opacity-100">
          {show3D && (
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          )}
        </div>
        {/* readability gradient on small screens where the scene sits behind the text */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(5_5_5/0.2),rgb(5_5_5/0.55)_55%,rgb(5_5_5/0.95))] md:bg-[linear-gradient(90deg,rgb(5_5_5/0.85),rgb(5_5_5/0.35)_55%,transparent)]" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pt-28 pb-24 sm:px-8"
        >
          <motion.div variants={stagger(0.12, 0.2)} initial="hidden" animate="show" className="pointer-events-auto max-w-2xl">
            <motion.div variants={fadeUp} className="mb-7 inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 text-xs sm:text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Open to SDE internships & backend roles
            </motion.div>

            <motion.p variants={fadeUp} className="font-mono text-sm text-soft mb-3">
              Hi, I&apos;m
            </motion.p>

            <AnimatedText
              as="h1"
              by="char"
              stagger={0.035}
              delay={0.45}
              text={PERSONAL_INFO.name}
              className="font-display text-[3.6rem] leading-[0.92] sm:text-8xl lg:text-[7.5rem] font-extrabold tracking-[-0.055em] text-fg"
              wordClassName={(_, i) => (i === 1 ? 'text-gradient' : undefined)}
            />

            <motion.h2 variants={fadeUp} className="mt-5 font-display text-xl sm:text-3xl font-medium text-fg/90">
              <RotatingTitle />
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted">
              {PERSONAL_INFO.intro}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <ButtonLink href={hrefFor('projects')} size="lg">
                Explore My Work
                <Icon name="ArrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href={PERSONAL_INFO.resume.path} download={PERSONAL_INFO.resume.fileName} variant="secondary" size="lg">
                <Icon name="Download" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download Resume
              </ButtonLink>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10">
              <SocialLinks delay={1.1} />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.a
          href="#home-stats"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('home-stats')?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted sm:flex"
        >
          <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">Scroll</span>
          <span className="relative h-10 w-6 rounded-full border border-white/20">
            <motion.span
              className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-white"
              animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.a>
      </section>

      {/* ------------------------------------------------------------ STATS */}
      <section id="home-stats" className="relative mx-auto max-w-7xl px-5 sm:px-8 -mt-6">
        <Reveal variants={stagger(0.1)} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="glow-border rounded-3xl surface p-5 sm:p-7">
              <div className="font-display text-3xl sm:text-5xl font-bold text-gradient">{s.value}</div>
              <div className="mt-2 text-xs sm:text-sm text-muted leading-snug">{s.label}</div>
            </motion.div>
          ))}
        </Reveal>
      </section>

      {/* ---------------------------------------------------- WHAT I BUILD */}
      <section className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-28 pb-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3">What I build</p>
            <AnimatedText
              inView
              as="h2"
              text="Backends, APIs and AI systems that ship."
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] max-w-2xl"
              wordClassName={(w) => (['AI', 'ship.'].includes(w) ? 'text-gradient' : 'text-[#6e6e6e]')}
            />
          </div>
          <ButtonLink href={hrefFor('projects')} variant="secondary">
            All projects <Icon name="ArrowUpRight" className="h-4 w-4" />
          </ButtonLink>
        </div>

        <Reveal variants={stagger(0.12)} className="grid gap-5 md:grid-cols-3">
          {featured.map((p) => (
            <motion.div key={p.id} variants={fadeUp}>
              <TiltCard className="h-full rounded-3xl">
                <a href={hrefFor('projects', p.id)} className="glow-border flex h-full flex-col rounded-3xl surface p-6 sm:p-7">
                  <div
                    className="icon-tile mb-6 h-14 w-14 rounded-2xl font-mono text-sm font-bold transition-colors duration-500 group-hover:bg-white group-hover:!text-black"
                  >
                    {p.title.slice(0, 2).toUpperCase()}
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">{p.category}</p>
                  <h3 className="font-display text-xl font-semibold text-fg">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted flex-1">{p.subtitle}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                    View case study <Icon name="ArrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </TiltCard>
            </motion.div>
          ))}
        </Reveal>
      </section>
    </Page>
  );
};

export default Home;
