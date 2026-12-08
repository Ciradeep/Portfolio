import React from 'react';
import { 
  Sparkles, 
  ExternalLink, 
  Layers, 
  CheckCircle2, 
  FolderGit2
} from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { Reveal } from './Reveal';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.04]">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <Reveal variant="fade-up" className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Featured Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">Projects</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-4">
            Real-world systems, architectural implementations, and problem-solving through code.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mt-4" />
        </Reveal>

        {/* Projects List */}
        <div className="space-y-12">
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.id}
              variant="fade-up"
              delay={idx * 100}
              className="rounded-3xl glass-card border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden glow-card"
            >
              {/* Top ambient highlight inside card */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                
                {/* Left Side: Project Core Info */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Category and Status Badge */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-purple-950/60 border border-purple-500/40 text-purple-300 font-semibold">
                      {project.category}
                    </span>
                    {project.status && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {project.status}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-purple-400 font-mono text-sm sm:text-base font-medium">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">
                      Key Architectural Highlights:
                    </span>
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2">
                      Technologies &amp; Architecture:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white/[0.04] border border-white/10 text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-purple-500/50 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <GithubIcon className="w-4 h-4 text-purple-400" />
                      <span>View on GitHub</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all duration-200 hover:-translate-y-0.5 shadow-md shadow-purple-600/20"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                </div>

                {/* Right Side: Architecture & System Visualizer Card */}
                <div className="lg:col-span-5 w-full">
                  <div className="rounded-2xl bg-[#0a0c16] border border-white/10 p-5 sm:p-6 space-y-4">
                    
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
                        <Layers className="w-4 h-4 text-purple-400" />
                        <span>System Architecture Preview</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">Indic Engine v1.0</span>
                    </div>

                    {/* Architecture Workflow Blocks */}
                    <div className="space-y-3 font-mono text-xs">
                      
                      <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 flex items-center justify-between">
                        <span className="text-slate-300">1. Client Request &amp; Text Ingestion</span>
                        <span className="text-purple-400 text-[11px]">REST API / JSON</span>
                      </div>

                      <div className="text-center text-purple-400/60 font-bold">↓</div>

                      <div className="p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/20 flex items-center justify-between">
                        <span className="text-slate-300">2. Indic AI / NLP Parsing Pipeline</span>
                        <span className="text-indigo-400 text-[11px]">Context Aware</span>
                      </div>

                      <div className="text-center text-purple-400/60 font-bold">↓</div>

                      <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/20 flex items-center justify-between">
                        <span className="text-slate-300">3. Backend Localization Services</span>
                        <span className="text-blue-400 text-[11px]">Java &amp; Spring Boot</span>
                      </div>

                      <div className="text-center text-purple-400/60 font-bold">↓</div>

                      <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 flex items-center justify-between">
                        <span className="text-slate-300">4. Relational Persistence &amp; Caching</span>
                        <span className="text-emerald-400 text-[11px]">SQL Schema</span>
                      </div>

                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>Status: Modular Pipeline</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Online
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            </Reveal>
          ))}
        </div>

        {/* Easily Extendable Section Footer */}
        <Reveal variant="scale-in" delay={120} className="mt-12 p-8 rounded-2xl glass-panel border border-dashed border-white/15 text-center flex flex-col items-center justify-center">
          <div className="p-3 rounded-full bg-white/[0.04] text-purple-400 mb-3 border border-white/10">
            <FolderGit2 className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-white mb-1">
            More Projects Under Active Development
          </h4>
          <p className="text-slate-400 text-sm max-w-xl mb-4">
            Actively building new backend applications, database optimizations, and software solutions. Check my GitHub repository for recent commits and open-source contributions.
          </p>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-purple-400 transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Explore Ciradeep on GitHub</span>
          </a>
        </Reveal>

      </div>
    </section>
  );
};
