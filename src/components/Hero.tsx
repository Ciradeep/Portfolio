import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Terminal, 
  Sparkles,
  Copy,
  Check
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="relative min-h-[640px] lg:min-h-[720px] lg:max-h-[860px] pt-28 pb-16 lg:py-20 flex items-center justify-center overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-blue-600/12 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-[350px] h-[350px] bg-indigo-600/12 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0 w-full">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-mono mb-6 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{PERSONAL_INFO.status}</span>
            </div>

            {/* Name */}
            <div className="mb-2">
              <span className="text-sm font-mono text-slate-400 uppercase tracking-widest block mb-1">
                Hello, I am
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
                Ciradeep <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400">US</span>
              </h1>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-200 mt-2 mb-4">
              Building Solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Through Code.</span>
            </h2>

            {/* Positioning Tags */}
            <div className="flex flex-wrap items-center gap-2 my-2">
              {PERSONAL_INFO.titles.map((title) => (
                <span
                  key={title}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.04] border border-white/10 text-slate-300 font-mono"
                >
                  {title}
                </span>
              ))}
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mt-4 mb-8">
              {PERSONAL_INFO.shortIntro} Specialized in designing robust Java architectures, Spring Boot services, and algorithmic problem-solving.
            </p>

            {/* Action Buttons & Social Icons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              {/* View Projects */}
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 bg-[length:200%_auto] hover:bg-[position:right_center] transition-all duration-300 shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 hover:-translate-y-0.5 text-center"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              {/* Download Resume */}
              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-purple-500/40 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer backdrop-blur-sm text-center"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Download Resume</span>
              </button>

              {/* Social Icons */}
              <div className="flex items-center justify-center sm:justify-start gap-2.5 pt-1 sm:pt-0 sm:ml-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-purple-500/40 text-slate-300 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="GitHub Profile"
                  title="Ciradeep's GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-blue-500/40 text-slate-300 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="LinkedIn Profile"
                  title="Ciradeep's LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Email Copy Bar */}
            <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-slate-400">
              <span className="font-mono text-purple-400">Direct Inquiries:</span>
              <button
                onClick={copyEmail}
                className="group inline-flex items-center gap-2 font-mono text-slate-300 hover:text-white transition-colors cursor-pointer bg-white/[0.03] px-2.5 py-1 rounded-md border border-white/5 break-all"
              >
                <span>{PERSONAL_INFO.email}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-purple-400 shrink-0" />
                )}
              </button>
              {copied && (
                <span className="text-emerald-400 text-xs font-mono animate-fade-in">
                  Copied to clipboard!
                </span>
              )}
            </div>

          </div>

          {/* Right Column: Interactive Code IDE Card */}
          <div className="lg:col-span-5 w-full min-w-0 max-w-full">
            <div className="relative rounded-2xl glass-card overflow-hidden shadow-2xl border border-white/10 glow-card max-w-full">
              
              {/* Window Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#0c0e18] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-purple-400" />
                  <span>Ciradeep.java</span>
                </div>
                <div className="text-[11px] font-mono text-purple-400/70 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/20">
                  JDK 17
                </div>
              </div>

              {/* Code Editor Body */}
              <div className="p-4 sm:p-5 font-mono text-[11px] lg:text-[11.5px] xl:text-[12.5px] leading-relaxed overflow-x-auto text-slate-300 bg-[#070912]/90 max-w-full">
                <div className="min-w-max">
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">1</span>
                  <span className="text-purple-400">package</span>
                  <span className="text-slate-300 ml-1.5">com.ciradeep.developer;</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">2</span>
                  <span className="text-slate-500">// Engineering student &amp; backend builder</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">3</span>
                  <span className="text-purple-400">public class</span>
                  <span className="text-amber-300 ml-1.5">Ciradeep</span>
                  <span className="text-purple-400 ml-1.5">implements</span>
                  <span className="text-blue-300 ml-1.5">SoftwareEngineer</span>
                  <span className="text-slate-300">{' {'}</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">4</span>
                  <span className="ml-4 text-purple-400">private final String</span>
                  <span className="text-slate-200 ml-1.5">college</span>
                  <span className="text-slate-400 ml-1">=</span>
                  <span className="text-emerald-300 ml-1.5">&quot;KPRIET&quot;</span>;
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">5</span>
                  <span className="ml-4 text-purple-400">private final String</span>
                  <span className="text-slate-200 ml-1.5">major</span>
                  <span className="text-slate-400 ml-1">=</span>
                  <span className="text-emerald-300 ml-1.5">&quot;ECE&quot;</span>;
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">6</span>
                  <span className="ml-4 text-purple-400">private final String[]</span>
                  <span className="text-slate-200 ml-1.5">coreStack</span>
                  <span className="text-slate-400 ml-1">= {'{'}</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">7</span>
                  <span className="ml-8 text-emerald-300">&quot;Java&quot;</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-emerald-300 ml-1">&quot;Spring Boot&quot;</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-emerald-300 ml-1">&quot;SQL&quot;</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-emerald-300 ml-1">&quot;JDBC&quot;</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">8</span>
                  <span className="ml-4 text-slate-400">{'}'};</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">9</span>
                  <span className="ml-4 text-purple-400">private boolean</span>
                  <span className="text-slate-200 ml-1.5">solvesProblemsDaily</span>
                  <span className="text-slate-400 ml-1">=</span>
                  <span className="text-rose-400 ml-1.5">true</span>;
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">10</span>
                  <span className="ml-4 text-purple-400">public void</span>
                  <span className="text-blue-300 ml-1.5">executeVision</span>() {'{'}
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">11</span>
                  <span className="ml-8 text-slate-300">System.out.println(</span>
                  <span className="text-emerald-300">&quot;Building Solutions Through Code.&quot;</span>
                  <span className="text-slate-300">);</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">12</span>
                  <span className="ml-4 text-slate-300">{'}'}</span>
                </div>
                <div className="flex">
                  <span className="text-slate-600 select-none w-6 text-right mr-4">13</span>
                  <span className="text-slate-300">{'}'}</span>
                </div>
                </div>
              </div>

              {/* Status Bar */}
              <div className="px-4 py-2.5 bg-[#0a0c16] border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Build: SUCCESS</span>
                </div>
                <div className="text-purple-400/90 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Clean Architecture</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
