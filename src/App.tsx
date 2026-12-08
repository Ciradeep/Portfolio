import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgress } from './components/ScrollProgress';

export const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#07080d] text-slate-100 flex flex-col font-sans selection:bg-purple-500/30 selection:text-purple-200">
      <ScrollProgress />

      {/* Dynamic Ambient Background Gradients with subtle scroll parallax */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute -top-40 left-1/2 w-[800px] h-[600px] bg-purple-900/10 rounded-full blur-[160px]"
          style={{ transform: 'translate3d(-50%, calc(var(--scroll-y, 0px) * -0.04), 0)' }}
        />
        <div
          className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[160px]"
          style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0px) * 0.05), 0)' }}
        />
        <div
          className="absolute top-2/3 -right-40 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[160px]"
          style={{ transform: 'translate3d(0, calc(var(--scroll-y, 0px) * -0.05), 0)' }}
        />
      </div>

      {/* Navigation Bar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10 flex-grow">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
};

export default App;
