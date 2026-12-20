import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Printer } from 'lucide-react';
import { Rich } from './ui';
import { personalInfo, experienceData, educationData, certificationsData, projectsData } from '../data/portfolioData';

const SELECTED = ['liprotides-curcumin', 'ripk1-kinase-networks', 'lung-cancer-rewiring', 'gcms-alcoholic-beverages', 'nnls-15n-deconvolution'];
const selected = projectsData.filter((p) => SELECTED.includes(p.id)).sort((a, b) => SELECTED.indexOf(a.id) - SELECTED.indexOf(b.id));

interface CurriculumVitaeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const H2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="font-serif text-2xl text-paper border-b border-rule pb-2 mb-4">{children}</h2>
);

export const CurriculumVitaeModal: React.FC<CurriculumVitaeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="cv-overlay fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-ink/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum vitae"
        className="cv-card relative w-full max-w-4xl max-h-[90vh] my-auto bg-ink-2 border border-rule flex flex-col text-left overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cv-toolbar flex items-center justify-between px-6 py-3 border-b border-rule shrink-0">
          <span className="text-sm text-muted">Curriculum vitae</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-paper hover:text-accent transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print / PDF
            </button>
            <button onClick={onClose} aria-label="Close" className="p-1.5 text-muted hover:text-paper transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="cv-doc px-6 py-8 sm:px-12 sm:py-10 overflow-y-auto space-y-10 text-sm text-muted leading-relaxed">
          <header>
            <h1 className="font-serif text-4xl sm:text-5xl text-paper leading-none">Lemuel Angelo Rayel</h1>
            <p className="mt-2 text-paper/80">Registered Chemist; MS Data Science student, De La Salle University - Manila</p>
            <p className="mt-2">
              {personalInfo.email} · {personalInfo.location} · linkedin.com/in/lemuel-angelo-rayel
            </p>
          </header>

          <section>
            <H2>Summary</H2>
            {personalInfo.fullBio.split(/\n\s*\n/).map((p, i) => (
              <p key={i} className={i ? 'mt-3' : ''}>{p}</p>
            ))}
          </section>

          <section>
            <H2>Education</H2>
            <div className="space-y-5">
              {educationData.map((edu) => (
                <div key={edu.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-x-4">
                    <span className="text-paper">{edu.degree}</span>
                    <span className="tabular-nums shrink-0">{edu.period}</span>
                  </div>
                  <div>{edu.institution}, {edu.location}</div>
                  {edu.grade && <div className="text-paper/80">{edu.grade}</div>}
                  {edu.thesis && <div className="italic">Thesis: {edu.thesis}</div>}
                </div>
              ))}
            </div>
          </section>

          <section>
            <H2>Experience</H2>
            <div className="space-y-6">
              {experienceData.map((exp) => (
                <div key={exp.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-x-4">
                    <span className="text-paper">
                      {exp.role}, {exp.organization}
                    </span>
                    <span className="tabular-nums shrink-0">{exp.period}</span>
                  </div>
                  <div>{exp.location}</div>
                  <ul className="mt-2 space-y-1 list-disc pl-5 marker:text-faint">
                    {exp.description.map((point, i) => (
                      <li key={i}><Rich text={point} /></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <H2>Selected research</H2>
            <div className="space-y-4">
              {selected.map((proj) => (
                <div key={proj.id} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-x-4">
                    <span className="text-paper"><Rich text={proj.title} /></span>
                    <span className="shrink-0">{proj.status}</span>
                  </div>
                  <p><Rich text={proj.summary} /></p>
                  {proj.publicationInfo?.journal && (
                    <p className="text-paper/80">
                      {proj.publicationInfo.journal} ({proj.publicationInfo.publisher}), {proj.publicationInfo.authorship}
                      {proj.publicationInfo.doi && (
                        <>
                          {'. '}
                          <a href={proj.publicationInfo.doi} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:text-accent">
                            {proj.publicationInfo.doi.replace('https://', '')}
                          </a>
                        </>
                      )}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <H2>Certifications and licensure</H2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {certificationsData.map((c) => (
                <li key={c.id} className="break-inside-avoid">
                  <div className="text-paper">{c.title}</div>
                  <div>{c.issuer}, {c.date}</div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
};
