import React from 'react';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  ShieldCheck,
  Star
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal variant="fade-up" className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Honors &amp; Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">Achievements</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-4">
            Validated milestones and competitive technical challenges.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-4" />
        </Reveal>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal
              key={item.id}
              variant="fade-up"
              delay={idx * 120}
              className="rounded-3xl glass-card border border-white/10 p-6 sm:p-8 flex flex-col justify-between glow-card relative overflow-hidden group hover:border-purple-500/40 transition-all duration-300"
            >
              {/* Subtle card glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all duration-300 pointer-events-none" />

              <div>
                {/* Header Icon + Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 text-purple-300 group-hover:scale-105 transition-transform duration-200">
                    {item.category === 'Hackathon' ? (
                      <Trophy className="w-7 h-7 text-amber-400" />
                    ) : (
                      <Award className="w-7 h-7 text-indigo-400" />
                    )}
                  </div>
                  
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-950/60 border border-purple-500/40 text-purple-300">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{item.badgeText}</span>
                  </span>
                </div>

                {/* Organization & Title */}
                <span className="text-xs font-mono uppercase tracking-wider text-purple-400/90 block mb-1">
                  {item.organization}
                </span>
                
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3 group-hover:text-purple-300 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Validation Note */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified Accomplishment</span>
                </span>
                <span className="text-slate-400">{item.category}</span>
              </div>

            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};
