import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.getElementById('contact-name')?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <footer className="relative bg-[#05060a] border-t border-white/[0.06] pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">

          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-mono font-bold text-white text-base shadow-sm">
                C
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Ciradeep US
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Java Backend Developer &amp; Electronics and Communication Engineering student at KPR Institute of Engineering and Technology. Building reliable solutions through code.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="p-2 rounded-lg bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Send a message"
                title={`Send a message (${PERSONAL_INFO.email})`}
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
                Sections
              </span>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#about" className="hover:text-purple-300 transition-colors">
                    About Me
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-purple-300 transition-colors">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-purple-300 transition-colors">
                    Projects
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
                Credentials
              </span>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#achievements" className="hover:text-purple-300 transition-colors">
                    Achievements
                  </a>
                </li>
                <li>
                  <a href="#education" className="hover:text-purple-300 transition-colors">
                    Education
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-purple-300 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Back to top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <div className="text-xs font-mono text-slate-400 md:text-right space-y-1">
              <span className="uppercase tracking-wider block text-slate-500">Location</span>
              <span className="text-slate-300 block">{PERSONAL_INFO.location}</span>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-6 md:mt-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white text-xs font-medium transition-all duration-200 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex items-center justify-center sm:justify-start text-xs font-mono text-slate-500">
          <p>
            &copy; {CURRENT_YEAR} Ciradeep US. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};
