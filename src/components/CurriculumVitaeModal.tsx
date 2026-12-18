import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Printer, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { Rich } from './ui';
import { personalInfo, experienceData, educationData, certificationsData, projectsData } from '../data/portfolioData';

interface CurriculumVitaeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CurriculumVitaeModal: React.FC<CurriculumVitaeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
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

  return createPortal(
    <div
      className="cv-overlay fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#0A0A0B]/90 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="cv-card relative w-full max-w-4xl max-h-[90vh] my-auto bg-[#141416] border border-[#27272A] shadow-2xl flex flex-col text-left overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle vermillion hairline accent */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#E34234]" />

        {/* CV Modal Toolbar */}
        <div className="cv-toolbar flex items-center justify-between px-6 py-4 border-b border-[#1C1C1F] bg-[#141416] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E34234]" />
            <h3 className="text-xs font-mono uppercase tracking-widest text-white">
              Curriculum Vitae • Lemuel Angelo Rayel
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              id="cv-print-btn"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#D4D4D8] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              id="cv-close-btn"
              aria-label="Close CV modal"
              className="p-1.5 text-[#71717A] hover:text-white border border-[#27272A] bg-[#0A0A0B] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable CV Document Body */}
        <div className="cv-doc p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#0A0A0B] text-[#A1A1AA] print:bg-white print:text-black text-sm">
          
          {/* Header */}
          <div className="border-b border-[#1C1C1F] pb-6">
            <h1 className="text-3xl font-light text-white tracking-tight">
              Lemuel Angelo Rayel
            </h1>
            <p className="text-xs uppercase tracking-[0.25em] text-[#71717A] font-mono mt-1">
              Registered Chemist (RCh) • M.S. Data Science Student
            </p>
            <div className="mt-4 flex flex-wrap gap-y-1 gap-x-6 text-xs text-[#71717A] font-mono">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-white" /> {personalInfo.email}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-white" /> {personalInfo.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5 text-white" /> LinkedIn: Lemuel Angelo Rayel
              </span>
            </div>
          </div>

          {/* Profile Summary */}
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white font-mono mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
              {personalInfo.fullBio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white font-mono mb-3">
              Education & Academic Honors
            </h2>
            <div className="space-y-4">
              {educationData.map((edu) => (
                <div key={edu.id} className="p-4 bg-[#141416] border border-[#27272A]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <strong className="text-sm font-medium text-white">{edu.degree}</strong>
                    <span className="text-xs font-mono text-[#71717A]">{edu.period}</span>
                  </div>
                  <div className="text-xs text-[#A1A1AA]">{edu.institution} — {edu.location}</div>
                  {edu.grade && (
                    <div className="text-xs text-[#E4E4E7] mt-1">
                      Academic Standing: <strong>{edu.grade}</strong>
                    </div>
                  )}
                  {edu.thesis && (
                    <div className="text-xs text-[#71717A] mt-1 italic">
                      Thesis: "{edu.thesis}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white font-mono mb-3">
              Research & Professional Experience
            </h2>
            <div className="space-y-4">
              {experienceData.map((exp) => (
                <div key={exp.id} className="p-4 bg-[#141416] border border-[#27272A]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <strong className="text-sm font-medium text-white">{exp.role}</strong>
                      <span className="text-xs text-[#A1A1AA] ml-2">@ {exp.organization}</span>
                    </div>
                    <span className="text-xs font-mono text-[#71717A]">{exp.period}</span>
                  </div>
                  <div className="text-xs text-[#52525B] mt-0.5">{exp.location}</div>

                  <ul className="mt-3 space-y-1.5 text-xs text-[#A1A1AA]">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-white mt-1.5 shrink-0" />
                        <span><Rich text={point} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Publications & Projects */}
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white font-mono mb-3">
              Key Publications & Selected Research
            </h2>
            <div className="space-y-3">
              {projectsData.slice(0, 5).map((proj) => (
                <div key={proj.id} className="p-4 bg-[#141416] border border-[#27272A] text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-white text-sm font-medium">{proj.title}</strong>
                    <span className="text-[10px] font-mono uppercase bg-[#0A0A0B] text-white px-2 py-0.5 border border-[#27272A]">
                      {proj.status}
                    </span>
                  </div>
                  <p className="text-[#A1A1AA] mt-1"><Rich text={proj.summary} /></p>
                  {proj.publicationInfo?.journal && (
                    <span className="inline-block mt-2 font-mono text-white text-[11px]">
                      {proj.publicationInfo.journal} ({proj.publicationInfo.publisher}) — {proj.publicationInfo.authorship}{proj.publicationInfo.doi && <> · <a href={proj.publicationInfo.doi} target="_blank" rel="noreferrer" className="underline">{proj.publicationInfo.doi.replace('https://', '')}</a></>}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Licensure */}
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white font-mono mb-3">
              Certifications & Professional Licensure
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {certificationsData.map((c) => (
                <div key={c.id} className="p-3 bg-[#141416] border border-[#27272A]">
                  <div className="font-medium text-white">{c.title}</div>
                  <div className="text-[#71717A] text-[11px] font-mono">{c.issuer} ({c.date})</div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  ,
    document.body
  );
};
