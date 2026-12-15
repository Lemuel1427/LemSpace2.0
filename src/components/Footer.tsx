import React from 'react';
import { Mail, Linkedin, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#1C1C1F] bg-[#0A0A0B] py-14 text-xs text-[#71717A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="text-xl font-bold tracking-tighter text-white">
              LR<span className="text-[#E34234]">.</span>
            </div>
            <div className="border-l border-[#27272A] pl-3 text-left">
              <div className="font-medium text-white text-xs uppercase tracking-wider">
                Lemuel Angelo Rayel
              </div>
              <div className="text-[10px] text-[#71717A] font-mono">
                Registered Chemist (RCh) • M.S. Data Science Candidate
              </div>
            </div>
          </div>

          {/* Social Links & Anchor Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-wider">
            <a
              href="#about"
              className="hover:text-white transition-colors"
            >
              Biography
            </a>
            <a
              href="#projects"
              className="hover:text-white transition-colors"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="hover:text-white transition-colors"
            >
              Skills
            </a>
            <a
              href={personalInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            id="footer-back-to-top-btn"
            className="p-2.5 bg-[#141416] border border-[#27272A] text-[#71717A] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[10px] uppercase font-mono tracking-wider">Top</span>
          </button>

        </div>

        <div className="mt-10 pt-6 border-t border-[#1C1C1F] flex flex-col sm:flex-row items-center justify-between gap-3 text-[#52525B] text-[11px]">
          <div>
            © {new Date().getFullYear()} Lemuel Angelo Rayel. All rights reserved.
          </div>
          <div className="font-mono uppercase tracking-widest text-[10px]">
            Biochemistry & Computational Data Science
          </div>
        </div>
      </div>
    </footer>
  );
};
