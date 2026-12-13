import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { ButtonLink } from '../../components/ui/Button';
import { Reveal } from '../../components/ui/Reveal';
import { Icon } from '../../components/Icons';
import { EDUCATION, EXPERIENCE, PERSONAL_INFO } from '../../data/personalInfo';
import { SKILL_CATEGORIES } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { ACHIEVEMENTS } from '../../data/achievements';
import { hrefFor } from '../../lib/router';
import { useIsCompact } from '../../lib/hooks';
import { fadeUp, stagger } from '../../animations/variants';

const Block: React.FC<{ title: string; icon: string; children: React.ReactNode }> = ({ title, icon, children }) => (
  <motion.section variants={fadeUp} className="rounded-3xl surface p-6 sm:p-7">
    <h2 className="mb-5 flex items-center gap-2.5 font-display text-lg font-semibold">
      <span className="icon-tile h-8 w-8 shrink-0 rounded-lg">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      {title}
    </h2>
    {children}
  </motion.section>
);

export const Resume: React.FC = () => {
  const compact = useIsCompact();
  const [previewFailed, setPreviewFailed] = useState(false);
  const path = PERSONAL_INFO.resume.path;

  return (
    <Page id="resume">
      <PageHeader
        index="07"
        eyebrow="Resume"
        title="Everything on one page."
        highlight={['one', 'page.']}
        subtitle="Download the PDF, open it in a new tab, or skim the highlights below."
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12 flex flex-wrap gap-3"
        >
          <ButtonLink href={path} download={PERSONAL_INFO.resume.fileName} size="lg">
            <Icon name="Download" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /> Download Resume
          </ButtonLink>
          <ButtonLink href={path} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
            <Icon name="Eye" className="h-4 w-4" /> View Resume
          </ButtonLink>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">
          {/* Summary blocks */}
          <Reveal variants={stagger(0.1)} className="space-y-5">
            <Block title="Professional summary" icon="User">
              <p className="text-sm leading-relaxed text-soft">{PERSONAL_INFO.intro}</p>
            </Block>

            <Block title="Education" icon="GraduationCap">
              <p className="font-semibold text-fg">{EDUCATION.institution}</p>
              <p className="text-sm text-muted">{EDUCATION.location}</p>
              <p className="mt-2 text-sm text-soft">
                B.E. in {EDUCATION.major} · <span className="text-fg">CGPA {EDUCATION.cgpa}</span>
              </p>
            </Block>

            <Block title="Experience" icon="Briefcase">
              {EXPERIENCE.map((e) => (
                <div key={e.role}>
                  <p className="font-semibold text-fg">{e.role}</p>
                  <p className="text-sm text-muted">
                    {e.company}, {e.location} · {e.date}
                  </p>
                </div>
              ))}
            </Block>

            <Block title="Skills" icon="Layers">
              <div className="space-y-3">
                {SKILL_CATEGORIES.map((c) => (
                  <div key={c.id} className="text-sm">
                    <span className="font-medium text-fg">{c.title}: </span>
                    <span className="text-muted">{c.skills.map((s) => s.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </Block>

            <Block title="Projects" icon="FolderGit2">
              <ul className="space-y-3">
                {PROJECTS.map((p) => (
                  <li key={p.id}>
                    <a href={hrefFor('projects', p.id)} className="group flex items-start justify-between gap-3">
                      <span>
                        <span className="font-medium text-fg group-hover:text-white transition-colors">{p.title}</span>
                        <span className="block text-xs text-muted">{p.technologies.join(' · ')}</span>
                      </span>
                      <Icon name="ArrowUpRight" className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-white" />
                    </a>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Achievements & certifications" icon="Trophy">
              <ul className="space-y-2">
                {ACHIEVEMENTS.filter((a) => a.category !== 'Experience').map((a) => (
                  <li key={a.id} className="flex gap-2.5 text-sm text-soft">
                    <Icon name="CircleCheck" className="mt-0.5 h-4 w-4 shrink-0 text-fg" />
                    <span>
                      {a.organization} — {a.title}
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          </Reveal>

          {/* PDF preview — desktop only; phones get the buttons above, which open the native viewer. */}
          <motion.div
            initial={{ opacity: 0, rotateY: -14, x: 40 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1400 }}
            className="lg:sticky lg:top-28 h-fit"
          >
            <div className="glow-border overflow-hidden rounded-[1.75rem] glass p-2">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="flex items-center gap-2 font-mono text-xs text-muted">
                  <Icon name="FileText" className="h-4 w-4 text-soft" /> {PERSONAL_INFO.resume.fileName}
                </span>
                <a href={path} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-fg hover:underline">
                  Open ↗
                </a>
              </div>
              {compact || previewFailed ? (
                <a
                  href={path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid aspect-[8.5/11] place-items-center rounded-2xl bg-ink-2 text-center"
                >
                  <span className="px-6">
                    <Icon name="FileText" className="mx-auto h-12 w-12 text-soft" />
                    <span className="mt-4 block font-display text-lg font-semibold">Tap to open the PDF</span>
                    <span className="mt-1 block text-sm text-muted">Opens in your device&apos;s PDF viewer</span>
                  </span>
                </a>
              ) : (
                <object
                  data={`${path}#view=FitH&toolbar=0`}
                  type="application/pdf"
                  aria-label="Resume preview"
                  className="aspect-[8.5/11] w-full rounded-2xl bg-white"
                  onError={() => setPreviewFailed(true)}
                >
                  <a href={path} className="block p-8 text-center text-fg">
                    Your browser can&apos;t preview PDFs — open the resume instead.
                  </a>
                </object>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </Page>
  );
};

export default Resume;
