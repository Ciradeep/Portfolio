import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { Icon } from '../../components/Icons';
import { ACHIEVEMENTS, type AchievementCategory } from '../../data/achievements';
import { EASE } from '../../animations/variants';

/** Monochrome: categories are told apart by grey level and icon, not colour. */
const CATEGORY_STYLE: Record<AchievementCategory, { color: string; dot: string }> = {
  Hackathon: { color: 'text-fg', dot: '#ffffff' },
  Certification: { color: 'text-soft', dot: '#b3b3b3' },
  'Coding Milestone': { color: 'text-soft', dot: '#8a8a8a' },
  Experience: { color: 'text-muted', dot: '#5c5c5c' },
};

export const Achievements: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 50%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 22 });

  const counts = ACHIEVEMENTS.reduce<Record<string, number>>((acc, a) => ({ ...acc, [a.category]: (acc[a.category] ?? 0) + 1 }), {});

  return (
    <Page id="achievements">
      <PageHeader
        index="05"
        eyebrow="Achievements & certifications"
        title="Milestones along the way."
        highlight={['Milestones']}
        subtitle="Hackathons, verified certifications, coding milestones and experience."
      />

      {/* Summary chips */}
      <div className="mx-auto mb-16 flex max-w-6xl flex-wrap gap-3 px-5 sm:px-8">
        {Object.entries(counts).map(([cat, n], i) => (
          <motion.span
            key={cat}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.08 }}
            className="chip !text-sm !px-4 !py-2"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: CATEGORY_STYLE[cat as AchievementCategory].dot }} />
            {cat} <span className="text-muted">× {n}</span>
          </motion.span>
        ))}
      </div>

      {/* Timeline */}
      <section ref={ref} className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <div className="absolute left-[27px] sm:left-[35px] md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/10" />
        <motion.div
          style={{ scaleY: progress }}
          className="absolute left-[27px] sm:left-[35px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-white via-white/70 to-white/20 shadow-[0_0_16px_rgb(255_255_255/0.45)]"
        />

        <ol className="space-y-10 md:space-y-14">
          {ACHIEVEMENTS.map((a, i) => {
            const right = i % 2 === 1;
            const style = CATEGORY_STYLE[a.category];
            return (
              <li key={a.id} className="relative grid md:grid-cols-2 md:gap-16">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="absolute left-[7px] sm:left-[15px] md:left-1/2 top-6 z-10 grid h-10 w-10 md:-translate-x-1/2 place-items-center rounded-full border border-white/40 bg-ink shadow-[0_0_24px_-6px_rgb(255_255_255/0.6)]"
                >
                  <Icon name={a.icon} className={`h-4 w-4 ${style.color}`} />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: right ? 60 : -60, rotateY: right ? -15 : 15 }}
                  whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  style={{ transformPerspective: 1200 }}
                  className={`pl-14 sm:pl-16 md:pl-0 ${right ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}`}
                >
                  <TiltCard max={6} className="rounded-3xl">
                    <div className="glow-border rounded-3xl surface p-6 sm:p-7">
                      <div className={`flex flex-wrap items-center gap-2 ${right ? '' : 'md:justify-end'}`}>
                        <span className={`font-mono text-[0.7rem] uppercase tracking-widest ${style.color}`}>{a.category}</span>
                        <span className="chip !text-[0.65rem]">{a.badge}</span>
                      </div>
                      <h2 className="mt-3 font-display text-xl sm:text-2xl font-semibold">{a.title}</h2>
                      <p className="mt-1 text-sm text-soft">{a.organization}</p>
                      {a.date && (
                        <p className={`mt-2 flex items-center gap-1.5 font-mono text-xs text-muted ${right ? '' : 'md:justify-end'}`}>
                          <Icon name="Calendar" className="h-3.5 w-3.5" /> {a.date}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-muted">{a.description}</p>
                      {a.url && (
                        <a href={a.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-fg hover:underline">
                          Verify <Icon name="ArrowUpRight" className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </TiltCard>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </section>
    </Page>
  );
};

export default Achievements;
