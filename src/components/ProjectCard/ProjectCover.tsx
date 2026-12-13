import React from 'react';
import { motion } from 'framer-motion';
import type { Project } from '../../data/projects';
import { PROJECTS } from '../../data/projects';
import { usePrefersReducedMotion } from '../../lib/hooks';

/** Light positions vary per project so covers don't look identical. */
const LIGHT_POS = ['20% 15%', '80% 20%', '50% 0%', '15% 80%', '85% 75%'];

/**
 * Generative monochrome cover art for a project (no fake screenshots):
 * a white key light on graphite, a perspective grid floor, orbiting rings and
 * the project glyph on a frosted plate.
 */
export const ProjectCover: React.FC<{ project: Project; className?: string; large?: boolean }> = ({ project, className = '', large = false }) => {
  const reduced = usePrefersReducedMotion();
  const pos = LIGHT_POS[Math.max(0, PROJECTS.indexOf(project)) % LIGHT_POS.length];

  return (
    <div className={`relative isolate overflow-hidden bg-[#0c0c0c] ${className}`} aria-hidden="true">
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at ${pos}, rgb(255 255 255 / 0.22), transparent 55%)` }} />
      <div className="absolute inset-0 bg-[linear-gradient(160deg,transparent_40%,rgb(0_0_0/0.6))]" />

      {/* perspective grid floor */}
      <div className="absolute inset-x-[-50%] bottom-[-10%] h-[70%] [perspective:400px]">
        <div
          className="h-full w-full origin-bottom [transform:rotateX(62deg)]"
          style={{
            backgroundImage: 'linear-gradient(to right, rgb(255 255 255 / 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.14) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'linear-gradient(to top, #000, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, #000, transparent)',
          }}
        />
      </div>

      {/* orbit rings */}
      <div className="absolute inset-0 grid place-items-center">
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: large ? `${46 + i * 22}%` : `${54 + i * 26}%`,
              aspectRatio: '1',
              borderColor: i ? 'rgb(255 255 255 / 0.12)' : 'rgb(255 255 255 / 0.22)',
              borderStyle: i ? 'dashed' : 'solid',
            }}
            animate={reduced ? undefined : { rotate: i ? -360 : 360 }}
            transition={{ duration: 30 + i * 12, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-white shadow-[0_0_14px_rgb(255_255_255/0.9)]" />
          </motion.div>
        ))}
        <motion.div
          animate={reduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className={`relative rounded-2xl border border-white/20 bg-white/[0.06] px-5 py-3 font-mono font-bold text-white backdrop-blur-md shadow-[0_20px_60px_-15px_rgb(255_255_255/0.35)] ${
            large ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {project.glyph}
        </motion.div>
      </div>

      <div className="absolute left-4 top-4 flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/10" />
      </div>
      <div className="absolute bottom-4 right-4 font-mono text-[0.65rem] uppercase tracking-[0.25em] text-white/45">{project.id}</div>
    </div>
  );
};
