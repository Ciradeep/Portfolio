import React, { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { Reveal } from '../../components/ui/Reveal';
import { Icon } from '../../components/Icons';
import { SKILL_CATEGORIES, type Skill } from '../../data/skills';
import { EASE } from '../../animations/variants';
import { usePrefersReducedMotion } from '../../lib/hooks';

type Filter = 'all' | string;

const SkillCard: React.FC<{ skill: Skill; category: string; index: number }> = ({ skill, category, index }) => (
  <motion.li
    layout
    initial={{ opacity: 0, scale: 0.85, y: 24 }}
    animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: index * 0.035, duration: 0.5, ease: EASE } }}
    exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
    className="list-none"
  >
    <TiltCard max={14} className="h-full rounded-3xl">
      <div
        className="relative flex h-full flex-col overflow-hidden rounded-3xl surface p-5"
      >
        {/* Glyph tile floats above the card plane in 3D */}
        <div className="flex items-start justify-between gap-3" style={{ transform: 'translateZ(40px)' }}>
          <motion.div
            whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.6 } }}
            className="icon-tile h-14 w-14 rounded-2xl font-display text-base font-bold transition-[background-color,color,box-shadow] duration-500 group-hover:bg-white group-hover:!text-black group-hover:shadow-[0_10px_30px_-8px_rgb(255_255_255/0.5)]"
          >
            {skill.glyph}
          </motion.div>
          {skill.level && <span className="chip chip-strong !text-[0.65rem]">{skill.level}</span>}
        </div>
        <h3 className="mt-5 font-display text-lg font-semibold leading-tight" style={{ transform: 'translateZ(25px)' }}>
          {skill.name}
        </h3>
        <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-widest text-muted/70">{category}</p>
        {skill.note && <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">{skill.note}</p>}
        <span
          className="absolute -bottom-12 -right-12 h-28 w-28 rounded-full bg-white opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-[0.12]"
        />
      </div>
    </TiltCard>
  </motion.li>
);

/** Two counter-scrolling rows of every skill name, for ambient motion. */
const Marquee: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const names = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name));
  const rows = [names, [...names].reverse()];
  return (
    <div aria-hidden="true" className="relative mt-24 space-y-4 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      {rows.map((row, r) => (
        <motion.div
          key={r}
          className="flex w-max gap-4"
          animate={reduced ? undefined : { x: r === 0 ? ['0%', '-50%'] : ['-50%', '0%'] }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        >
          {[...row, ...row].map((n, i) => (
            <span key={i} className="font-display text-2xl sm:text-4xl font-semibold text-white/[0.07] whitespace-nowrap">
              {n} <span className="text-white/20">✦</span>
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export const Skills: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const filters = [{ id: 'all', title: 'All', icon: 'Layers' }, ...SKILL_CATEGORIES];

  const visible = useMemo(
    () =>
      SKILL_CATEGORIES.filter((c) => filter === 'all' || c.id === filter).flatMap((c) => c.skills.map((s) => ({ skill: s, category: c.title }))),
    [filter],
  );
  const active = SKILL_CATEGORIES.find((c) => c.id === filter);

  return (
    <Page id="skills">
      <PageHeader
        index="02"
        eyebrow="Skills & stack"
        title="The toolkit behind the work."
        highlight={['toolkit']}
        subtitle="Languages, frameworks and tools I've used in real projects. No made-up percentages, just what I build with."
      />

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Category filter */}
        <LayoutGroup>
          <div role="tablist" aria-label="Skill categories" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none]">
            {filters.map((f) => {
              const isActive = filter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(f.id)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'text-black' : 'text-muted hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-filter"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_0_24px_-6px_rgb(255_255_255/0.6)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Icon name={f.icon} className="h-4 w-4" /> {f.title}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <AnimatePresence mode="wait">
          <motion.p
            key={filter}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mb-6 font-mono text-xs text-muted"
          >
            {active ? active.description : `${visible.length} skills across ${SKILL_CATEGORIES.length} categories`}
          </motion.p>
        </AnimatePresence>

        <motion.ul layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence>
            {visible.map(({ skill, category }, i) => (
              <SkillCard key={skill.name} skill={skill} category={category} index={i} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>

      {/* Category overview */}
      <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-3">At a glance</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">Stack by category</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((c, i) => (
            <Reveal key={c.id} transition={{ delay: (i % 3) * 0.08 }}>
              <button
                onClick={() => {
                  setFilter(c.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="glow-border h-full w-full rounded-3xl surface p-6 text-left transition-transform duration-500 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-10 w-10 shrink-0 rounded-xl">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{c.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.skills.map((s) => (
                    <span key={s.name} className="chip">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                      {s.name}
                    </span>
                  ))}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <Marquee />
    </Page>
  );
};

export default Skills;
