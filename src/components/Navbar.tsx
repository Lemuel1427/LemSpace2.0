import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onOpenCvModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCvModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Credentials', href: '#credentials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0B]/95 backdrop-blur-md border-b border-[#1C1C1F] py-4 shadow-xl'
          : 'bg-[#0A0A0B]/60 backdrop-blur-sm py-6 border-b border-[#1C1C1F]/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#"
            id="nav-brand-link"
            className="group flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <div className="text-xl font-bold tracking-tighter text-white">
              LR<span className="text-[#E34234]">.</span>
            </div>
            <div className="hidden sm:block border-l border-[#27272A] pl-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#E4E4E7] block">
                Lemuel Angelo Rayel
              </span>
              <span className="text-[10px] text-[#71717A] uppercase tracking-widest block font-mono">
                RCh • Chemist & Data Scientist
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-[#71717A]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenCvModal}
              id="nav-view-cv-btn"
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E4E4E7] bg-[#141416] hover:bg-[#18181B] border border-[#27272A] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#A1A1AA]" />
              <span>Resume / CV</span>
            </button>

            <a
              href={personalInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-linkedin-btn"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#D4D4D8] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-black" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenCvModal}
              className="p-2 text-[#A1A1AA] hover:text-white bg-[#141416] border border-[#27272A]"
              title="View CV"
              aria-label="View CV"
            >
              <FileText className="w-4 h-4 text-[#A1A1AA]" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="nav-mobile-toggle"
              aria-label="Toggle Navigation Menu"
              className="p-2 text-[#71717A] hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0B] border-b border-[#1C1C1F] px-6 pt-4 pb-6 space-y-4 shadow-2xl">
          <div className="grid gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-xs font-semibold uppercase tracking-widest text-[#A1A1AA] hover:text-white transition-colors block border-b border-[#1C1C1F]"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCvModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#141416] border border-[#27272A]"
            >
              <FileText className="w-4 h-4 text-[#A1A1AA]" />
              <span>Curriculum Vitae</span>
            </button>

            <a
              href={personalInfo.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#D4D4D8]"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
