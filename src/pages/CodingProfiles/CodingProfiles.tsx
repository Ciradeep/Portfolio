import React from 'react';
import { motion } from 'framer-motion';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { CountUp } from '../../components/ui/CountUp';
import { Reveal } from '../../components/ui/Reveal';
import { Icon, GithubIcon } from '../../components/Icons';
import { ACHIEVEMENTS } from '../../data/achievements';
import { GITHUB_USERNAME, getSocial } from '../../data/socialLinks';
import { PROJECTS } from '../../data/projects';
import { useGithub } from '../../lib/github';
import { EASE } from '../../animations/variants';

/** Grey ramp for the language breakdown (monochrome theme). */
const GREYS = ['#ffffff', '#b3b3b3', '#808080', '#595959', '#3d3d3d', '#2a2a2a'];

const cardIn = (i: number) => ({
  initial: { opacity: 0, y: 50, scale: 0.94, rotateY: -12 },
  animate: { opacity: 1, y: 0, scale: 1, rotateY: 0 },
  transition: { delay: 0.25 + i * 0.12, duration: 0.7, ease: EASE },
  style: { transformPerspective: 1200 },
});

const ProfileButton: React.FC<{ url?: string; label: string }> = ({ url, label }) =>
  url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-fg transition-colors hover:border-white/40 hover:bg-white/[0.06]"
    >
      {label} <Icon name="ArrowUpRight" className="h-4 w-4" />
    </a>
  ) : null;

export const CodingProfiles: React.FC = () => {
  const gh = useGithub(GITHUB_USERNAME);
  const leetcode = getSocial('leetcode');
  const hackerrank = getSocial('hackerrank');
  const github = getSocial('github');
  const hrCerts = ACHIEVEMENTS.filter((a) => a.organization === 'HackerRank');

  const languages = (gh.repos ?? []).reduce<Record<string, number>>((acc, r) => {
    if (r.language) acc[r.language] = (acc[r.language] ?? 0) + 1;
    return acc;
  }, {});
  const langTotal = Object.values(languages).reduce((a, b) => a + b, 0);
  const langOrder = Object.entries(languages).sort((a, b) => b[1] - a[1]);
  const langGrey = (lang: string) => GREYS[Math.min(GREYS.length - 1, Math.max(0, langOrder.findIndex(([l]) => l === lang)))];

  return (
    <Page id="profiles">
      <PageHeader
        index="04"
        eyebrow="Coding profiles"
        title="Where I practise and publish code."
        highlight={['practise', 'publish']}
        subtitle="Problem-solving on LeetCode, verified skills on HackerRank and open-source projects on GitHub."
      />

      <section className="mx-auto grid max-w-6xl gap-5 px-5 sm:px-8 lg:grid-cols-3">
        {/* LeetCode */}
        <motion.div {...cardIn(0)}>
          <TiltCard className="h-full rounded-[2rem]" spotlightColor="rgb(255 255 255 / 0.07)">
            <div className="glow-border relative flex h-full flex-col overflow-hidden rounded-[2rem] surface p-7">
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/[0.06] blur-3xl" />
              <div className="flex items-center gap-3">
                <span className="icon-tile h-12 w-12 shrink-0 rounded-2xl">
                  <Icon name="leetcode" className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">LeetCode</h2>
                  <p className="font-mono text-xs text-muted">Data structures & algorithms</p>
                </div>
              </div>
              <div className="mt-8">
                <CountUp to={115} suffix="+" className="font-display text-6xl font-bold text-fg" />
                <p className="mt-1 text-sm text-muted">problems solved</p>
              </div>
              <p className="mt-6 flex-1 text-sm leading-relaxed text-muted">
                Regular practice across arrays, linked lists, trees, graphs, sorting, searching and dynamic programming.
              </p>
              <ProfileButton url={leetcode?.url} label="View LeetCode profile" />
            </div>
          </TiltCard>
        </motion.div>

        {/* HackerRank */}
        <motion.div {...cardIn(1)}>
          <TiltCard className="h-full rounded-[2rem]" spotlightColor="rgb(255 255 255 / 0.06)">
            <div className="glow-border relative flex h-full flex-col overflow-hidden rounded-[2rem] surface p-7">
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/[0.06] blur-3xl" />
              <div className="flex items-center gap-3">
                <span className="icon-tile h-12 w-12 shrink-0 rounded-2xl">
                  <Icon name="hackerrank" className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">HackerRank</h2>
                  <p className="font-mono text-xs text-muted">Verified skill certificates</p>
                </div>
              </div>
              <div className="mt-8">
                <CountUp to={hrCerts.length} className="font-display text-6xl font-bold text-fg" />
                <p className="mt-1 text-sm text-muted">certifications earned</p>
              </div>
              <ul className="mt-6 flex-1 space-y-2.5">
                {hrCerts.map((c, i) => (
                  <motion.li
                    key={c.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-sm"
                  >
                    <Icon name="BadgeCheck" className="h-4 w-4 text-fg" />
                    {c.title}
                  </motion.li>
                ))}
              </ul>
              <ProfileButton url={hackerrank?.url} label="View HackerRank profile" />
            </div>
          </TiltCard>
        </motion.div>

        {/* GitHub (live) */}
        <motion.div {...cardIn(2)}>
          <TiltCard className="h-full rounded-[2rem]">
            <div className="glow-border relative flex h-full flex-col overflow-hidden rounded-[2rem] surface p-7">
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/[0.06] blur-3xl" />
              <div className="flex items-center gap-3">
                {gh.user ? (
                  <img src={gh.user.avatar_url} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-2xl border border-white/10 grayscale" />
                ) : (
                  <span className="icon-tile h-12 w-12 shrink-0 rounded-2xl">
                    <GithubIcon className="h-6 w-6" />
                  </span>
                )}
                <div>
                  <h2 className="font-display text-xl font-semibold">GitHub</h2>
                  <p className="font-mono text-xs text-muted">@{GITHUB_USERNAME}</p>
                </div>
                <span
                  className={`ml-auto chip !text-[0.62rem] ${gh.status === 'ready' ? '!text-fg !border-white/25' : '!text-muted'}`}
                  title={gh.status === 'error' ? 'Live data unavailable right now' : undefined}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${gh.status === 'ready' ? 'bg-white animate-pulse' : 'bg-muted'}`} />
                  {gh.status === 'ready' ? 'Live' : gh.status === 'loading' ? 'Loading' : 'Offline'}
                </span>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { k: 'Repos', v: gh.user?.public_repos },
                  { k: 'Followers', v: gh.user?.followers },
                  { k: 'Following', v: gh.user?.following },
                ].map(({ k, v }) => (
                  <div key={k} className="rounded-2xl bg-white/[0.03] p-3 text-center">
                    <div className="font-display text-2xl font-bold text-soft">
                      {typeof v === 'number' ? <CountUp to={v} /> : gh.status === 'loading' ? <span className="inline-block h-6 w-8 animate-pulse rounded bg-white/10" /> : '—'}
                    </div>
                    <div className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted">{k}</div>
                  </div>
                ))}
              </div>

              {langTotal > 0 && (
                <div className="mt-6">
                  <div className="flex h-2 overflow-hidden rounded-full bg-white/5">
                    {langOrder.map(([lang, n]) => (
                      <motion.span
                        key={lang}
                        initial={{ width: 0 }}
                        animate={{ width: `${(n / langTotal) * 100}%` }}
                        transition={{ duration: 1, ease: EASE, delay: 0.4 }}
                        style={{ background: langGrey(lang) }}
                        title={`${lang}: ${n} repo${n > 1 ? 's' : ''}`}
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                    {langOrder.map(([lang, n]) => (
                      <span key={lang} className="flex items-center gap-1.5 text-xs text-muted">
                        <span className="h-2 w-2 rounded-full" style={{ background: langGrey(lang) }} />
                        {lang} <span className="text-muted/60">{n}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-6 flex-1 text-sm leading-relaxed text-muted">
                {gh.status === 'error'
                  ? `Live stats are unavailable right now. ${PROJECTS.length} featured repositories are listed on the Projects page.`
                  : 'Repository languages from public, non-forked repos.'}
              </p>
              <ProfileButton url={github?.url} label="View GitHub profile" />
            </div>
          </TiltCard>
        </motion.div>
      </section>

      {/* Recent repositories (live) */}
      {gh.repos && gh.repos.length > 0 && (
        <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow mb-3">Live from GitHub</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-10">Recently updated repositories</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gh.repos.slice(0, 6).map((r, i) => (
              <motion.a
                key={r.name}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.08, duration: 0.6, ease: EASE }}
                whileHover={{ y: -6 }}
                className="glow-border group flex flex-col rounded-3xl surface p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-mono text-sm font-semibold text-fg">
                    <Icon name="FolderGit2" className="h-4 w-4 text-soft" />
                    {r.name}
                  </span>
                  <Icon name="ArrowUpRight" className="h-4 w-4 text-muted transition-all group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted line-clamp-3">{r.description ?? 'No description provided.'}</p>
                <div className="mt-5 flex items-center gap-4 font-mono text-xs text-muted">
                  {r.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: langGrey(r.language) }} />
                      {r.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Icon name="Star" className="h-3.5 w-3.5" />
                    {r.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="GitFork" className="h-3.5 w-3.5" />
                    {r.forks_count}
                  </span>
                  <span className="ml-auto">{new Date(r.pushed_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </section>
      )}
    </Page>
  );
};

export default CodingProfiles;
