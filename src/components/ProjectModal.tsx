import React, { useEffect } from 'react';
import { X, Award, CheckCircle2, Cpu, Wrench, BookOpen } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#0A0A0B]/90 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-8 bg-[#141416] border border-[#27272A] p-6 sm:p-8 text-left overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle vermillion hairline accent */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#E34234]" />

        {/* Close Button */}
        <button
          onClick={onClose}
          id="project-modal-close-btn"
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 text-[#71717A] hover:text-white border border-[#27272A] bg-[#0A0A0B] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase bg-[#0A0A0B] text-[#A1A1AA] border border-[#27272A]">
              {project.category}
            </span>
            <span className="px-2.5 py-0.5 text-[10px] uppercase bg-[#1F1F23] text-white border border-[#27272A]">
              {project.status}
            </span>
            <span className="text-[11px] text-[#52525B] font-mono">
              {project.date}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A1AA]">
            {project.subtitle}
          </p>
          <div className="text-xs font-mono text-[#71717A]">
            Role: <span className="text-white">{project.role}</span>
          </div>
        </div>

        {/* Publication / Award Banner */}
        {project.publicationInfo && (
          <div className="mt-5 p-4 bg-[#0A0A0B] border border-[#27272A] text-xs text-[#A1A1AA] space-y-1">
            <div className="flex items-center gap-2 font-semibold text-white uppercase tracking-wider text-[11px]">
              <Award className="w-4 h-4 text-white" />
              <span>Publication & Academic Distinction</span>
            </div>
            {project.publicationInfo.journal && (
              <div>
                Journal: <strong className="text-white">{project.publicationInfo.journal}</strong> ({project.publicationInfo.publisher})
              </div>
            )}
            {project.publicationInfo.authorship && (
              <div>
                Authorship: <span className="text-white font-medium">{project.publicationInfo.authorship}</span>
              </div>
            )}
            {project.publicationInfo.award && (
              <div className="text-[#E4E4E7] font-medium">
                Distinction: {project.publicationInfo.award}
              </div>
            )}
          </div>
        )}

        {/* Abstract */}
        <div className="mt-6 space-y-2">
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#71717A] font-mono flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-[#A1A1AA]" />
            <span>Scientific Scope / Abstract</span>
          </h4>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed bg-[#0A0A0B] p-4 border border-[#27272A]">
            {project.abstract}
          </p>
        </div>

        {/* Methodologies */}
        <div className="mt-6 space-y-2.5">
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#71717A] font-mono flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-[#A1A1AA]" />
            <span>Key Methodologies & Protocols</span>
          </h4>
          <ul className="space-y-2">
            {project.methodologies.map((method, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-[#A1A1AA]">
                <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                <span>{method}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Key Outcomes */}
        <div className="mt-6 space-y-2.5">
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#71717A] font-mono flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#A1A1AA]" />
            <span>Outcomes & Impact</span>
          </h4>
          <ul className="space-y-2">
            {project.keyOutcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-white">
                <span className="w-1.5 h-1.5 bg-white mt-1.5 shrink-0" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tools & Instrumentation */}
        {project.tools.length > 0 && (
        <div className="mt-6 pt-5 border-t border-[#1C1C1F]">
          <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#71717A] font-mono mb-3 flex items-center gap-2">
            <Wrench className="w-3.5 h-3.5 text-[#A1A1AA]" />
            <span>Instruments & Computational Tooling</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 text-[11px] font-mono uppercase bg-[#0A0A0B] text-[#A1A1AA] border border-[#27272A]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
        )}

        {/* Modal Footer */}
        <div className="mt-8 pt-4 border-t border-[#1C1C1F] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#D4D4D8] transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
