import React from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Sparkles, 
  CheckCircle2,
  Layers
} from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal variant="fade-up" className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Academic Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Formal <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">Education</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-4">
            Undergraduate engineering education blending electronic fundamentals with software engineering.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-4" />
        </Reveal>

        {/* Education Timeline Card */}
        <Reveal variant="scale-in" delay={100} className="max-w-4xl mx-auto">
          <div className="rounded-3xl glass-card border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden glow-card">
            
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-white/10">
              
              <div className="flex items-start gap-4">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 text-purple-300 shrink-0">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {EDUCATION_DATA.institution}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 sm:gap-3 text-purple-300 font-mono text-sm sm:text-base">
                    <span className="font-semibold">{EDUCATION_DATA.degree}</span>
                    <span className="hidden sm:inline text-slate-500">•</span>
                    <span>{EDUCATION_DATA.major}</span>
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col items-start md:items-end justify-between md:justify-start gap-2 shrink-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Currently Enrolled
                </span>
                <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  <span>{EDUCATION_DATA.location}</span>
                </span>
              </div>

            </div>

            {/* Description Narrative */}
            <div className="py-6 space-y-4">
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {EDUCATION_DATA.description}
              </p>
            </div>

            {/* Core Academic Focus Areas */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Key Academic &amp; Technical Concentrations:</span>
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EDUCATION_DATA.focusAreas.map((area, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 transition-colors flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                    <span className="text-sm text-slate-200">{area}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
};
