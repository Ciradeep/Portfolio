import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { Reveal } from '../../components/ui/Reveal';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { Icon } from '../../components/Icons';
import { ABOUT, EDUCATION, EXPERIENCE, PERSONAL_INFO } from '../../data/personalInfo';
import { ACHIEVEMENTS } from '../../data/achievements';
import { PROJECTS } from '../../data/projects';
import { fadeUp, slideRight, stagger } from '../../animations/variants';

const samsung = ACHIEVEMENTS.find((a) => a.id === 'samsung-hackathon')!;

/** Journey, in the order things appear on the resume. Only real items. */
const JOURNEY = [
  {
    icon: 'GraduationCap',
    tag: 'Education',
    title: `${EDUCATION.degree} — ${EDUCATION.major}`,
    meta: `${EDUCATION.institution} · ${EDUCATION.location}`,
    body: `CGPA ${EDUCATION.cgpa}. ${EDUCATION.description}`,
  },
  {
    icon: 'Code2',
    tag: 'Software focus',
    title: 'Backends, APIs & applied AI',
    meta: `${PROJECTS.length} projects on GitHub`,
    body: 'Built Python and Java backends with REST APIs and MySQL, and AI projects using RAG and LLM evaluation — from Indic localization to real-time proctoring.',
  },
  {
    icon: 'Trophy',
    tag: 'Hackathon',
    title: samsung.title,
    meta: samsung.organization,
    body: samsung.description,
  },
  ...EXPERIENCE.map((e) => ({
    icon: 'Cpu',
    tag: 'Internship',
    title: e.role,
    meta: `${e.company}, ${e.location} · ${e.date}`,
    body: `Embedded systems and IoT internship at ${e.company}.`,
  })),
];

export const About: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <Page id="about">
      <PageHeader
        index="01"
        eyebrow="About me"
        title="Engineer by training, developer by obsession."
        highlight={['developer', 'obsession.']}
        subtitle="ECE undergraduate combining electronics fundamentals with software engineering and backend development."
      />

      {/* Intro + identity card */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <Reveal variants={stagger(0.12)} className="space-y-6 text-base sm:text-lg leading-relaxed text-soft">
          <motion.p variants={slideRight}>{ABOUT.summary}</motion.p>
          <motion.p variants={slideRight}>
            Outside coursework I build backend services and applied-AI projects — {PROJECTS.length} of them are on GitHub, from Indic content localization to real-time online proctoring.
          </motion.p>
          <motion.p variants={slideRight} className="relative rounded-2xl border-l-2 border-white/40 bg-white/[0.06] py-4 pl-5 pr-4 text-fg">
            <span className="eyebrow block mb-1.5 !text-[0.65rem]">Career goal</span>
            {ABOUT.goal}
          </motion.p>
        </Reveal>

        <Reveal variants={fadeUp}>
          <TiltCard max={8} className="rounded-[2rem]">
            <div className="glow-border relative overflow-hidden rounded-[2rem] surface p-7 sm:p-8">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.06] blur-3xl" />
              <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/[0.06] blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white !text-black font-display text-xl font-bold text-white shadow-[0_0_40px_-8px_rgb(255_255_255/0.41)]">
                    CU
                  </div>
                  <div>
                    <p className="font-display text-xl font-semibold">{PERSONAL_INFO.name}</p>
                    <p className="text-sm text-muted">{PERSONAL_INFO.role} · ECE Undergraduate</p>
                  </div>
                </div>
                <dl className="mt-7 space-y-4 text-sm">
                  {[
                    ['GraduationCap', 'Education', `${EDUCATION.institution}`],
                    ['BadgeCheck', 'CGPA', EDUCATION.cgpa],
                    ['MapPin', 'Based in', PERSONAL_INFO.location],
                    ['Rocket', 'Looking for', 'SDE internships & backend roles'],
                  ].map(([icon, k, v]) => (
                    <div key={k} className="flex items-start gap-3">
                      <span className="mt-0.5 icon-tile h-8 w-8 shrink-0 rounded-lg">
                        <Icon name={icon} className="h-4 w-4" />
                      </span>
                      <div>
                        <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-muted">{k}</dt>
                        <dd className="text-fg">{v}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </section>

      {/* Interests */}
      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-3">What drives me</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">Professional interests</h2>
        </Reveal>
        <Reveal variants={stagger(0.1)} className="grid gap-4 sm:grid-cols-2">
          {ABOUT.traits.map((t, i) => (
            <motion.div key={t.title} variants={fadeUp}>
              <TiltCard max={6} className="h-full rounded-3xl">
                <div className="glow-border h-full rounded-3xl surface p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile h-12 w-12 shrink-0 rounded-2xl">
                      <Icon name={t.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-muted/60">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.desc}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </Reveal>
      </section>

      {/* Journey timeline */}
      <section className="mx-auto mt-28 max-w-4xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-3">Journey</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-12">The path so far</h2>
        </Reveal>
        <div ref={timelineRef} className="relative pl-10 sm:pl-14">
          <div className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-px bg-white/10" />
          <motion.div
            style={{ scaleY: line }}
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-white via-white/70 to-white/20 shadow-[0_0_12px_rgb(255_255_255/0.45)]"
          />
          <ol className="space-y-10">
            {JOURNEY.map((j) => (
              <motion.li
                key={j.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={slideRight}
                className="relative"
              >
                <span className="absolute -left-10 sm:-left-14 top-0 grid h-8 w-8 sm:h-12 sm:w-12 place-items-center rounded-full border border-white/40 bg-ink text-soft shadow-[0_0_20px_-4px_rgb(255_255_255/0.36)]">
                  <Icon name={j.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div className="rounded-3xl surface p-6 transition-colors hover:border-white/40">
                  <span className="chip !text-fg">{j.tag}</span>
                  <h3 className="mt-3 font-display text-lg sm:text-xl font-semibold">{j.title}</h3>
                  <p className="mt-1 font-mono text-xs text-soft">{j.meta}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{j.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Focus areas */}
      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow mb-3">Coursework & focus</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-8">Academic focus areas</h2>
        </Reveal>
        <Reveal variants={stagger(0.06)} className="flex flex-wrap gap-3">
          {EDUCATION.focusAreas.map((f) => (
            <motion.span key={f} variants={fadeUp} whileHover={{ y: -3 }} className="chip !whitespace-normal !text-sm !px-4 !py-2 hover:border-white/40">
              <Icon name="CircleCheck" className="h-4 w-4 text-fg" /> {f}
            </motion.span>
          ))}
        </Reveal>
      </section>
    </Page>
  );
};

export default About;
