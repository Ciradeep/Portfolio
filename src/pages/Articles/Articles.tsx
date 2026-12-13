import React from 'react';
import { motion } from 'framer-motion';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { Icon } from '../../components/Icons';
import { ARTICLES, type Article } from '../../data/articles';
import { EASE } from '../../animations/variants';

const ArticleCard: React.FC<{ article: Article; index: number }> = ({ article, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: EASE }}
  >
    <TiltCard max={7} className="h-full rounded-3xl">
      <a href={article.url} target="_blank" rel="noopener noreferrer" className="glow-border flex h-full flex-col overflow-hidden rounded-3xl surface">
        <div className="relative aspect-[16/9] overflow-hidden bg-ink-2">
          {article.thumbnail ? (
            <img src={article.thumbnail} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgb(255_255_255/0.23),transparent_55%),radial-gradient(circle_at_80%_80%,rgb(255_255_255/0.18),transparent_55%)]" />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            {article.date && <span>{new Date(article.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</span>}
            {article.readingTime && <span>· {article.readingTime}</span>}
          </div>
          <h2 className="mt-3 font-display text-xl font-semibold">{article.title}</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.description}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-soft">
            Read more <Icon name="ArrowUpRight" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>
    </TiltCard>
  </motion.div>
);

/** Clearly-labelled placeholder used until real articles are added. */
const PlaceholderCard: React.FC<{ index: number }> = ({ index }) => (
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.7, delay: 0.3 + index * 0.12, ease: EASE }}
    className="flex flex-col overflow-hidden rounded-3xl border border-dashed border-white/15 bg-white/[0.015]"
    aria-label="Article placeholder"
  >
    <div className="relative aspect-[16/9] overflow-hidden bg-ink-2">
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(110deg,transparent_30%,rgb(255_255_255/0.05)_50%,transparent_70%)]"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: index * 0.3 }}
      />
      <span className="absolute left-4 top-4 chip !text-fg !border-white/25">Placeholder</span>
    </div>
    <div className="p-6 space-y-3">
      <div className="h-3 w-1/3 rounded bg-white/[0.06]" />
      <div className="h-5 w-4/5 rounded bg-white/[0.08]" />
      <div className="h-3 w-full rounded bg-white/[0.05]" />
      <div className="h-3 w-2/3 rounded bg-white/[0.05]" />
      <p className="pt-2 font-mono text-xs text-muted">Coming soon</p>
    </div>
  </motion.div>
);

export const Articles: React.FC = () => (
  <Page id="articles">
    <PageHeader
      index="06"
      eyebrow="Articles & writing"
      title="Notes from the build log."
      highlight={['build', 'log.']}
      subtitle={
        ARTICLES.length
          ? 'Write-ups on backend engineering, APIs and applied AI.'
          : 'No articles have been published yet. Write-ups on backend engineering and applied AI will be featured here.'
      }
    />
    <section className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.length
          ? ARTICLES.map((a, i) => <ArticleCard key={a.id} article={a} index={i} />)
          : [0, 1, 2].map((i) => <PlaceholderCard key={i} index={i} />)}
      </div>
    </section>
  </Page>
);

export default Articles;
