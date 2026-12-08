import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
  highlight: string;
  subtitle?: string;
  accent?: 'purple' | 'blue' | 'indigo' | 'amber';
}

const accentStyles = {
  purple: {
    badge: 'bg-purple-950/60 border-purple-500/40 text-purple-300',
    num: 'text-purple-400',
    line: 'from-purple-500/50 via-indigo-500/20 to-transparent',
    highlight: 'from-purple-400 via-fuchsia-300 to-indigo-400',
    bar: 'from-purple-500 to-indigo-500',
  },
  blue: {
    badge: 'bg-blue-950/60 border-blue-500/40 text-blue-300',
    num: 'text-blue-400',
    line: 'from-blue-500/50 via-cyan-500/20 to-transparent',
    highlight: 'from-blue-400 via-cyan-300 to-indigo-400',
    bar: 'from-blue-500 to-cyan-400',
  },
  indigo: {
    badge: 'bg-indigo-950/60 border-indigo-500/40 text-indigo-300',
    num: 'text-indigo-400',
    line: 'from-indigo-500/50 via-purple-500/20 to-transparent',
    highlight: 'from-indigo-400 via-purple-300 to-blue-400',
    bar: 'from-indigo-500 to-purple-500',
  },
  amber: {
    badge: 'bg-amber-950/40 border-amber-500/35 text-amber-300',
    num: 'text-amber-400',
    line: 'from-amber-500/45 via-purple-500/20 to-transparent',
    highlight: 'from-amber-300 via-purple-300 to-indigo-400',
    bar: 'from-amber-400 to-purple-500',
  },
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  label,
  title,
  highlight,
  subtitle,
  accent = 'purple',
}) => {
  const s = accentStyles[accent];

  return (
    <Reveal variant="fade-up" className="mb-12 sm:mb-14">
      {/* Top Section Boundary Marker */}
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono uppercase tracking-wider shrink-0 ${s.badge}`}
        >
          <span className={`font-bold ${s.num}`}>{number}</span>
          <span className="text-white/25">/</span>
          <span>{label}</span>
        </div>
        <div className={`h-px flex-1 bg-gradient-to-r ${s.line}`} />
      </div>

      {/* Title & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {title}{' '}
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${s.highlight}`}>
              {highlight}
            </span>
          </h2>
          <div className={`w-16 h-1 bg-gradient-to-r ${s.bar} rounded-full mt-3`} />
        </div>

        {subtitle && (
          <p className="text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed md:text-right">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
};
