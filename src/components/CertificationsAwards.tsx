import React, { useState } from 'react';
import {
  Award,
  CheckCircle,
  FileBadge,
  ShieldCheck,
  Medal
} from 'lucide-react';
import { awardsData, certificationsData } from '../data/portfolioData';

export const CertificationsAwards: React.FC = () => {
  const [certFilter, setCertFilter] = useState<string>('All');

  const categories = [
    'All',
    'Licensure',
    'Bioinformatics & Omics',
    'Data Science & Coding',
    'Laboratory Standards'
  ];

  const filteredCerts = certificationsData.filter(
    (c) => certFilter === 'All' || c.category === certFilter
  );

  return (
    <section id="credentials" className="py-24 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl">
          <h2 className="text-[#71717A] uppercase text-xs tracking-[0.3em] font-semibold mb-3">
            Credentials & Distinctions
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
            Honours, Awards & Certifications
          </h3>
          <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
            Government licensure, international scientific credentials, and national academic distinctions.
          </p>
        </div>

        {/* Featured Licensure Banner */}
        <div className="mt-12 p-6 sm:p-8 bg-[#141416] border border-[#27272A] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#0A0A0B] border border-[#27272A] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-[#1F1F23] text-white border border-[#E34234]/40">
                  Official PRC Licensure
                </span>
                <span className="text-xs font-mono text-[#71717A]">October 2025</span>
              </div>
              <h4 className="text-lg sm:text-xl font-medium text-white tracking-tight">
                Chemist Licensure (Registered Chemist - RCh)
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#71717A] leading-relaxed max-w-2xl">
                Professional Regulation Commission (PRC), Republic of the Philippines. Legally licensed to conduct, oversee, and certify chemical assays, safety protocols, and laboratory procedures.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2 px-4 py-2 bg-[#0A0A0B] border border-[#27272A] text-white text-xs font-mono">
            <CheckCircle className="w-4 h-4 text-[#E34234]" />
            <span className="uppercase tracking-wider">Active & Verified</span>
          </div>
        </div>

        {/* Honours & Awards Grid */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <Medal className="w-4 h-4 text-[#A1A1AA]" />
            <h4 className="text-xl font-light text-white tracking-tight">
              Academic & Competition Distinctions
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {awardsData.map((award) => (
              <div
                key={award.id}
                className="p-6 bg-[#141416] border border-[#27272A] hover:border-[#3F3F46] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#52525B] mb-2 uppercase tracking-wider">
                    <span className="text-[#A1A1AA]">{award.institution}</span>
                    <span>{award.date}</span>
                  </div>

                  <h5 className="text-base font-medium text-white tracking-tight">
                    {award.title}
                  </h5>

                  {award.description && (
                    <p className="mt-2 text-xs text-[#71717A] leading-relaxed">
                      {award.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-[#1C1C1F] flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#A1A1AA]">
                  <Award className="w-3.5 h-3.5 text-white" />
                  <span>Merit Distinction</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Specialized Training */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <FileBadge className="w-4 h-4 text-[#A1A1AA]" />
              <h4 className="text-xl font-light text-white tracking-tight">
                Specialized Certifications & Workshops
              </h4>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCertFilter(cat)}
                  className={`px-3.5 py-1.5 text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    certFilter === cat
                      ? 'bg-white text-black'
                      : 'bg-[#141416] text-[#71717A] hover:text-white border border-[#27272A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                className="p-5 bg-[#141416] border border-[#27272A] hover:border-[#3F3F46] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase mb-2">
                  <span className="px-2 py-0.5 bg-[#0A0A0B] text-[#A1A1AA] border border-[#27272A]">
                    {cert.category}
                  </span>
                  <span className="text-[#52525B]">{cert.date}</span>
                </div>

                <h5 className="text-sm font-medium text-white tracking-tight">
                  {cert.title}
                </h5>
                <p className="mt-1 text-xs text-[#71717A]">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
