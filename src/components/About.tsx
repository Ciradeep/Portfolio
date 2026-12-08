import React from 'react';
import { 
  GraduationCap, 
  Cpu, 
  Server, 
  Binary, 
  Database, 
  CheckCircle2, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { ABOUT_DETAILS, EDUCATION_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <Reveal variant="fade-up" className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Profile &amp; Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-4" />
        </Reveal>

        {/* Top Split: Narrative & Highlight Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          
          {/* Main Story */}
          <Reveal variant="fade-left" delay={80} className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              Bridging Electronics Engineering with Robust <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Java Backend Development</span>
            </h3>
            
            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              I am an <strong className="text-white font-semibold">Electronics and Communication Engineering</strong> undergraduate at <strong className="text-purple-300 font-semibold">{EDUCATION_DATA.institution}</strong>. While my degree gives me a deep understanding of hardware systems and computational logic, my passion is channeled into writing clean, maintainable backend code and engineering scalable solutions.
            </p>

            <p className="text-slate-300/90 leading-relaxed text-base">
              My primary focus centers around the <strong className="text-white">Java ecosystem</strong>, constructing RESTful services with <strong className="text-indigo-300">Spring Boot</strong>, interfacing with databases via <strong className="text-indigo-300">JDBC and SQL</strong>, and consistently sharpening my problem-solving capabilities with <strong className="text-purple-300">Data Structures &amp; Algorithms</strong>.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-sm text-slate-300">
              <div className="flex items-center gap-2 bg-white/[0.03] px-3.5 py-2 rounded-xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Backend Architecture</span>
              </div>
              <div className="flex items-center gap-2 bg-white/[0.03] px-3.5 py-2 rounded-xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Algorithmic Problem Solving</span>
              </div>
              <div className="flex items-center gap-2 bg-white/[0.03] px-3.5 py-2 rounded-xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Relational Database Systems</span>
              </div>
            </div>
          </Reveal>

          {/* Quick Academic & Focus Badge Card */}
          <Reveal variant="fade-right" delay={160} className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl glass-card border border-white/10 glow-card relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/30 text-blue-300">
                  Undergraduate
                </span>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white mb-1">
                  KPR Institute of Engineering and Technology
                </h4>
                <p className="text-purple-400 font-mono text-sm">
                  Electronics and Communication Engineering
                </p>
                <p className="text-slate-400 text-xs mt-1">
                  Coimbatore, Tamil Nadu
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  Core Engineering Values
                </span>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Combining analytical rigor, structured problem decomposition, and systematic performance optimization to create reliable enterprise software.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Goal: Impactful Engineering</span>
              <a 
                href="#education" 
                className="inline-flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors"
              >
                <span>View Education</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>

        </div>

        {/* 4 Pillars of Competence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ABOUT_DETAILS.traits.map((trait, index) => {
            const icons = [
              <Server key="0" className="w-6 h-6 text-purple-400" />,
              <Binary key="1" className="w-6 h-6 text-indigo-400" />,
              <Database key="2" className="w-6 h-6 text-blue-400" />,
              <Cpu key="3" className="w-6 h-6 text-cyan-400" />,
            ];

            return (
              <Reveal
                key={trait.title}
                variant="fade-up"
                delay={index * 90}
                className="p-6 rounded-2xl glass-card border border-white/10 flex flex-col justify-between group hover:border-purple-500/40 transition-all duration-300"
              >
                <div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 w-fit mb-4 group-hover:scale-110 transition-transform duration-200">
                    {icons[index % icons.length]}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {trait.title}
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {trait.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
