import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '../../data/projects';
import { hrefFor } from '../../lib/router';
import { EASE } from '../../animations/variants';
import { TiltCard } from '../TiltCard/TiltCard';
import { Icon, GithubIcon } from '../Icons';
import { ProjectCover } from './ProjectCover';

export const TechBadges: React.FC<{ items: string[]; delay?: number }> = ({ items, delay = 0 }) => (
  <motion.ul
    className="flex flex-wrap gap-2"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: delay } } }}
  >
    {items.map((t) => (
      <motion.li
        key={t}
        variants={{ hidden: { opacity: 0, y: 10, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1 } }}
        whileHover={{ y: -2, borderColor: 'rgb(255 255 255 / 0.27)' }}
        className="chip"
      >
        {t}
      </motion.li>
    ))}
  </motion.ul>
);

export const ProjectLinks: React.FC<{ project: Project; compact?: boolean }> = ({ project, compact }) => (
  <div className="flex flex-wrap gap-2.5">
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] font-semibold text-fg transition-colors hover:border-white/40 hover:bg-white/[0.06] ${
        compact ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-sm'
      }`}
    >
      <GithubIcon className="h-4 w-4" /> Source code
    </a>
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 rounded-full btn-primary font-semibold text-white ${
          compact ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-sm'
        }`}
      >
        <Icon name="ExternalLink" className="h-4 w-4" /> Live demo
      </a>
    )}
  </div>
);

/** Large alternating showcase row used for featured projects. */
export const FeaturedProject: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const flip = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: EASE }}
      style={{ transformPerspective: 1200 }}
      className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <TiltCard max={7} className="rounded-[2rem]">
          <a href={hrefFor('projects', project.id)} className="glow-border block overflow-hidden rounded-[2rem]" aria-label={`Open ${project.title} details`}>
            <ProjectCover project={project} large className="aspect-[16/10] transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.04]" />
          </a>
        </TiltCard>
      </div>

      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-soft">0{index + 1}</span>
          <span className="h-px w-8 bg-gradient-to-r from-white to-transparent" />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">{project.category}</span>
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-tight">{project.title}</h2>
        <p className="mt-1 text-lg text-soft">{project.subtitle}</p>
        <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

        <div className="mt-5">
          <TechBadges items={project.technologies} delay={0.2} />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg/90 hover:text-white transition-colors"
        >
          <motion.span animate={{ rotate: open ? 90 : 0 }} className="inline-flex">
            <Icon name="ChevronRight" className="h-4 w-4" />
          </motion.span>
          {open ? 'Hide' : 'Show'} key features
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden"
            >
              {project.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.08 * i } }}
                  className="mt-3 flex gap-3 text-sm leading-relaxed text-soft"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white shadow-[0_0_8px_rgb(255_255_255/0.45)]" />
                  {h}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={hrefFor('projects', project.id)}
            className="group inline-flex items-center gap-2 rounded-full btn-primary px-5 py-2.5 text-sm font-semibold text-white"
          >
            Case study <Icon name="ArrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
};

/** Compact card for the remaining projects. */
export const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40, rotateX: 10 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
    style={{ transformPerspective: 1000 }}
  >
    <TiltCard max={9} className="h-full rounded-[1.75rem]">
      <div className="glow-border flex h-full flex-col overflow-hidden rounded-[1.75rem] surface">
        <a href={hrefFor('projects', project.id)} aria-label={`Open ${project.title} details`} className="block overflow-hidden">
          <ProjectCover project={project} className="aspect-[16/9] transition-transform duration-700 group-hover:scale-105" />
        </a>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">{project.category}</span>
            {project.status && <span className="chip !text-fg !border-white/25 !bg-white/[0.06]">{project.status}</span>}
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold">{project.title}</h3>
          <p className="mt-1 text-sm text-soft">{project.subtitle}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
          <div className="mt-5">
            <TechBadges items={project.technologies} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a href={hrefFor('projects', project.id)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-soft hover:text-white">
              Details <Icon name="ArrowRight" className="h-3.5 w-3.5" />
            </a>
            <ProjectLinks project={project} compact />
          </div>
        </div>
      </div>
    </TiltCard>
  </motion.div>
);
