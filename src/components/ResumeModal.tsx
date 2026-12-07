import React, { useEffect } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Mail, 
  MapPin, 
  Trophy,
  Award,
  GraduationCap
} from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA, PROJECTS, ACHIEVEMENTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.resumePath;
    link.download = 'Ciradeep_US_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0e18] border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#101322] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Resume Preview • Ciradeep US</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-medium text-white transition-colors cursor-pointer shadow-sm"
              title="Download PDF Resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition-colors cursor-pointer ml-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 font-sans">
          
          {/* Resume Header */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Ciradeep US
                </h1>
                <p className="text-purple-400 font-mono text-sm sm:text-base mt-1">
                  Java Backend Developer • Software Developer • ECE Student
                </p>
              </div>

              <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400 space-y-1">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-purple-400" />
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-300 hover:text-white">
                    {PERSONAL_INFO.email}
                  </a>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
                <div className="flex items-center gap-3 pt-1">
                  <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-purple-300 hover:underline">
                    GitHub
                  </a>
                  <span>•</span>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-blue-300 hover:underline">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <p className="text-slate-300 text-sm mt-4 leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Education Section */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h2>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-white font-bold text-base">
                <span>{EDUCATION_DATA.institution}</span>
                <span className="text-xs font-mono text-purple-300 font-normal">Coimbatore, Tamil Nadu</span>
              </div>
              <p className="text-sm text-slate-300 font-medium">
                {EDUCATION_DATA.degree} in {EDUCATION_DATA.major}
              </p>
              <p className="text-xs text-slate-400 pt-1">
                Coursework focus: Java systems, Database design (SQL), Data Structures &amp; Algorithms, Computer Networks, and Microprocessors.
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-purple-400">
              Technical Competencies
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-white font-semibold block">Backend &amp; Languages:</span>
                <p className="text-slate-300">Java (OOP, Collections, Multithreading), Spring Boot, JDBC, Python</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-white font-semibold block">Database &amp; Storage:</span>
                <p className="text-slate-300">SQL (Relational Schema Design, Complex Queries, Joins, Constraints)</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-white font-semibold block">Core Computer Science:</span>
                <p className="text-slate-300">Data Structures and Algorithms (DSA), Problem Solving, Concurrency</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
                <span className="text-white font-semibold block">Web &amp; Presentation:</span>
                <p className="text-slate-300">HTML, CSS, JavaScript, REST APIs, Git &amp; GitHub</p>
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-purple-400">
              Projects
            </h2>

            {PROJECTS.map((project) => (
              <div key={project.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-base">{project.title}</span>
                    <span className="text-xs text-purple-300 font-mono">— {project.subtitle}</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20 w-fit mt-1 sm:mt-0">
                    {project.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-1 pt-1">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="text-purple-400">•</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 text-xs font-mono text-slate-400 flex flex-wrap gap-1.5">
                  <span className="text-slate-500">Tech:</span>
                  {project.technologies.map(t => (
                    <span key={t} className="text-purple-300">{t};</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Key Achievements */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              <span>Honors &amp; Accomplishments</span>
            </h2>

            <div className="space-y-2.5">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.id} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0 mt-0.5">
                    {item.category === 'Hackathon' ? <Trophy className="w-4 h-4 text-amber-400" /> : <Award className="w-4 h-4 text-indigo-400" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold text-sm">{item.title}</span>
                      <span className="text-xs font-mono text-slate-400">({item.organization})</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
