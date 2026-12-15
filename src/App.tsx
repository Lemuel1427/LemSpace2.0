/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { CertificationsAwards } from './components/CertificationsAwards';
import { ContactSection } from './components/ContactSection';
import { CurriculumVitaeModal } from './components/CurriculumVitaeModal';
import { Footer } from './components/Footer';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#E4E4E7] flex flex-col selection:bg-[#E34234] selection:text-white">
      {/* Top Sticky Navigation */}
      <Navbar onOpenCvModal={() => setCvModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero onOpenCvModal={() => setCvModalOpen(true)} />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceTimeline />
        <CertificationsAwards />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Curriculum Vitae Full Modal */}
      <CurriculumVitaeModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
