import React, { useState } from 'react';
import { Nav, Hero, About, Featured, ResearchIndex, Journey, Experience, Education, Honors, Skills, Contact, Footer } from './components/Sections';
import { CurriculumVitaeModal } from './components/CurriculumVitaeModal';
import { useSmoothScroll } from './components/ui';
import { ChibiPeek } from './components/Chibi';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  useSmoothScroll();
  return (
    <div className="min-h-screen">
      <Nav onOpenCv={() => setCvOpen(true)} />
      <main>
        <Hero />
        <About />
        <Featured />
        <ResearchIndex />
        <Journey />
        <Experience />
        <Education />
        <Honors />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ChibiPeek />
      <CurriculumVitaeModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
