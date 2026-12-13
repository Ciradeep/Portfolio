import React from 'react';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { FeaturedProject, ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { Reveal } from '../../components/ui/Reveal';
import { ButtonLink } from '../../components/ui/Button';
import { GithubIcon } from '../../components/Icons';
import { PROJECTS } from '../../data/projects';
import { getSocial } from '../../data/socialLinks';
import ProjectDetail from './ProjectDetail';

export const Projects: React.FC<{ param?: string }> = ({ param }) => {
  if (param) return <ProjectDetail id={param} />;

  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  const github = getSocial('github');

  return (
    <Page id="projects">
      <PageHeader
        index="03"
        eyebrow="Selected work"
        title="Projects built to solve real problems."
        highlight={['real', 'problems.']}
        subtitle="From AI-powered localization to real-time proctoring — backend-first systems with clean APIs. Open a project for the full case study."
      />

      <section className="mx-auto max-w-6xl space-y-28 sm:space-y-36 px-5 sm:px-8">
        {featured.map((p, i) => (
          <FeaturedProject key={p.id} project={p} index={i} />
        ))}
      </section>

      {others.length > 0 && (
        <section className="mx-auto mt-32 max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow mb-3">More builds</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">Also in the lab</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {github && (
        <Reveal className="mx-auto mt-20 max-w-6xl px-5 text-center sm:px-8">
          <ButtonLink href={github.url} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
            <GithubIcon className="h-5 w-5" /> Explore everything on GitHub
          </ButtonLink>
        </Reveal>
      )}
    </Page>
  );
};

export default Projects;
