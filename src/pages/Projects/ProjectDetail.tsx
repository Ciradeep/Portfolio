import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Page } from '../../components/PageTransition/Page';
import { ProjectCover } from '../../components/ProjectCard/ProjectCover';
import { ProjectLinks, TechBadges } from '../../components/ProjectCard/ProjectCard';
import { AnimatedText } from '../../components/AnimatedText/AnimatedText';
import { Reveal } from '../../components/ui/Reveal';
import { Icon } from '../../components/Icons';
import { PROJECTS, getProject } from '../../data/projects';
import { hrefFor } from '../../lib/router';
import { EASE, fadeUp, stagger } from '../../animations/variants';

/** Dedicated case-study page for one project: #/projects/:id */
const ProjectDetail: React.FC<{ id: string }> = ({ id }) => {
  const project = getProject(id);
  const { scrollY } = useScroll();
  const coverY = useTransform(scrollY, [0, 600], [0, -60]);
  const coverScale = useTransform(scrollY, [0, 600], [1, 0.94]);

  if (!project) {
    return (
      <Page id="projects" showNext={false}>
        <div className="mx-auto max-w-xl px-5 py-24 text-center">
          <p className="eyebrow mb-3">404</p>
          <h1 className="font-display text-4xl font-bold">Project not found</h1>
          <a href={hrefFor('projects')} className="mt-8 inline-flex items-center gap-2 text-soft hover:text-white">
            <Icon name="ChevronLeft" className="h-4 w-4" /> Back to all projects
          </a>
        </div>
      </Page>
    );
  }

  const i = PROJECTS.indexOf(project);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <Page id="projects" showNext={false}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.a
          href={hrefFor('projects')}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="group mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-fg"
        >
          <Icon name="ChevronLeft" className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> All projects
        </motion.a>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">{project.category}</span>
          {project.status && <span className="chip !text-fg !border-white/25">{project.status}</span>}
        </div>
        <AnimatedText
          as="h1"
          by="char"
          stagger={0.03}
          delay={0.1}
          text={project.title}
          className="mt-4 font-display text-5xl sm:text-7xl font-bold tracking-tight"
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6, ease: EASE }}
          className="mt-3 text-xl sm:text-2xl text-soft"
        >
          {project.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 18 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
          style={{ y: coverY, scale: coverScale, transformPerspective: 1400 }}
          className="glow-border mt-10 overflow-hidden rounded-[2rem]"
        >
          <ProjectCover project={project} large className="aspect-[16/9] sm:aspect-[21/9]" />
        </motion.div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Reveal>
              <h2 className="eyebrow mb-4">Overview</h2>
              <p className="text-lg leading-relaxed text-soft">{project.description}</p>
            </Reveal>

            <h2 className="eyebrow mt-12 mb-5">Key features</h2>
            <Reveal variants={stagger(0.1)} className="space-y-3">
              {project.highlights.map((h, n) => (
                <motion.div key={h} variants={fadeUp} className="flex gap-4 rounded-2xl surface p-5 transition-colors hover:border-white/40">
                  <span className="font-mono text-sm text-soft">{String(n + 1).padStart(2, '0')}</span>
                  <p className="text-sm sm:text-base leading-relaxed text-soft">{h}</p>
                </motion.div>
              ))}
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 h-fit space-y-6 rounded-3xl glass p-6 sm:p-7">
            <div>
              <h2 className="eyebrow mb-4">Tech stack</h2>
              <TechBadges items={project.technologies} />
            </div>
            <div className="h-px bg-white/10" />
            <div>
              <h2 className="eyebrow mb-4">Links</h2>
              <ProjectLinks project={project} />
              {!project.liveUrl && <p className="mt-3 text-xs text-muted">No public live demo yet — the source code is on GitHub.</p>}
            </div>
          </aside>
        </div>

        {/* Prev / next */}
        <nav aria-label="More projects" className="mt-24 grid gap-4 sm:grid-cols-2">
          {[
            { p: prev, label: 'Previous', icon: 'ChevronLeft' },
            { p: next, label: 'Next', icon: 'ChevronRight' },
          ].map(({ p, label, icon }) => (
            <a
              key={label}
              href={hrefFor('projects', p.id)}
              className={`group flex items-center gap-4 rounded-3xl surface p-6 transition-colors hover:border-white/40 ${label === 'Next' ? 'sm:flex-row-reverse sm:text-right' : ''}`}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 transition-colors group-hover:bg-white group-hover:text-black group-hover:border-white">
                <Icon name={icon} className="h-5 w-5" />
              </span>
              <span>
                <span className="eyebrow block !text-[0.65rem]">{label} project</span>
                <span className="font-display text-xl font-semibold">{p.title}</span>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </Page>
  );
};

export default ProjectDetail;
