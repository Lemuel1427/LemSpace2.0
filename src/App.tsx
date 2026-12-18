import React, { useState } from 'react';
import { Nav, Hero, About, Featured, ResearchIndex, Journey, Experience, Education, Honours, Skills, Contact, Footer } from './components/Sections';
import { CurriculumVitaeModal } from './components/CurriculumVitaeModal';
import { useSmoothScroll } from './components/ui';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  useSmoothScroll();
  return (
    <div className="grain min-h-screen">
      <Nav onOpenCv={() => setCvOpen(true)} />
      <main>
        <Hero />
        <About />
        <Featured />
        <ResearchIndex />
        <Journey />
        <Experience />
        <Education />
        <Honours />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <CurriculumVitaeModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
