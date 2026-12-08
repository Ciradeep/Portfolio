import React, { useState } from 'react';
import { 
  Server, 
  Database, 
  Binary, 
  Layout, 
  Sparkles, 
  Code2, 
  Terminal,
  Cpu
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server':
        return <Server className="w-5 h-5 text-purple-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-blue-400" />;
      case 'Binary':
        return <Binary className="w-5 h-5 text-indigo-400" />;
      case 'Layout':
        return <Layout className="w-5 h-5 text-cyan-400" />;
      default:
        return <Code2 className="w-5 h-5 text-purple-400" />;
    }
  };

  const filteredCategories = selectedCategory === 'all'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(cat => cat.title.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]">
      {/* Background glow effects */}
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal variant="fade-up" className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">Skills</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-4">
            Focused on robust Java backend architecture, database modeling, and algorithmic problem-solving.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-4" />
        </Reveal>

        {/* Filter Pills */}
        <Reveal variant="fade-up" delay={100} className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25 border border-purple-400/40'
                : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            All Skills
          </button>
          <button
            onClick={() => setSelectedCategory('backend')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
              selectedCategory === 'backend'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25 border border-purple-400/40'
                : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            Backend &amp; Java
          </button>
          <button
            onClick={() => setSelectedCategory('database')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
              selectedCategory === 'database'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25 border border-purple-400/40'
                : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            Database &amp; SQL
          </button>
          <button
            onClick={() => setSelectedCategory('algorithms')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
              selectedCategory === 'algorithms'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25 border border-purple-400/40'
                : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            Algorithms &amp; Core
          </button>
          <button
            onClick={() => setSelectedCategory('frontend')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
              selectedCategory === 'frontend'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25 border border-purple-400/40'
                : 'bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] border border-white/10'
            }`}
          >
            Web Fundamentals
          </button>
        </Reveal>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((category, idx) => (
            <Reveal
              key={category.title}
              variant="fade-up"
              delay={idx * 90}
              className="rounded-2xl glass-card border border-white/10 p-6 sm:p-8 flex flex-col justify-between glow-card"
            >
              <div>
                {/* Card Title & Icon */}
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                    {getCategoryIcon(category.iconName)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skill Items List */}
                <div className="mt-6 space-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 hover:bg-white/[0.04] transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white group-hover:text-purple-300 transition-colors text-base">
                            {skill.name}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-950/50 text-purple-300 border border-purple-500/30">
                            {skill.tag}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-emerald-400/90 font-medium bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-500/20">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Footer Note */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-purple-400" />
                  <span>Production &amp; Project Ready</span>
                </span>
                <span className="text-slate-400">{category.skills.length} core competencies</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Highlighted Tech Stack Banner */}
        <Reveal variant="scale-in" delay={120} className="mt-14 p-6 sm:p-8 rounded-2xl glass-panel border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 text-purple-300">
              <Cpu className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Core Stack In Focus
              </h4>
              <p className="text-xs sm:text-sm text-slate-400">
                Primary stack utilized in scalable systems, database design, and algorithmic competitive platforms.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {['Java', 'Spring Boot', 'SQL', 'JDBC', 'DSA', 'Python', 'HTML/CSS/JS'].map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-200 bg-white/[0.04] border border-white/10 shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
};
