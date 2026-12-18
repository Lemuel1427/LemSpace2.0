import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Linkedin,
  MapPin,
  Check,
  Copy,
  ArrowRight,
  FileText,
  ExternalLink
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCvModal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Main Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Elegant Subtitle / Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#E34234] animate-pulse" />
              <h2 className="text-[#71717A] uppercase text-xs tracking-[0.3em] font-semibold">
                Chemist (RCh) • Data Science Researcher
              </h2>
            </div>

            {/* Display Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.08] text-white tracking-tight mb-8">
              Lemuel<br />
              <span className="font-semibold text-white">Angelo Rayel</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed mb-10 font-normal">
              Specialized in high-resolution <strong className="text-white font-medium">LC-MS/MS Proteomics</strong>, <strong className="text-white font-medium">Metabolomics</strong>, and <strong className="text-white font-medium">In Silico Deconvolution Algorithms</strong>.
            </p>

            {/* Button Actions - Elegant Dark Archetype */}
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="bg-white text-black px-8 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#D4D4D8] transition-colors inline-flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onOpenCvModal}
                id="hero-view-cv-btn"
                className="border border-[#27272A] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#18181B] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#A1A1AA]" />
                <span>Resume / CV</span>
              </button>

              <a
                href={personalInfo.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin-btn"
                className="border border-[#27272A] text-[#A1A1AA] hover:text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-[#18181B] transition-colors inline-flex items-center gap-2"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-[#52525B]" />
              </a>
            </div>

            {/* Contact Metadata Bar */}
            <div className="mt-12 pt-8 border-t border-[#1C1C1F] flex flex-wrap items-center gap-y-3 gap-x-8 text-xs text-[#71717A] font-mono">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#52525B]" />
                <span>San Pedro, Laguna & Manila, PH</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#52525B]" />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-white transition-colors"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={copyEmailToClipboard}
                  className="p-1 hover:text-white text-[#52525B] transition-colors"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
