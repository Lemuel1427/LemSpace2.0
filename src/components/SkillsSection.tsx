import React, { useState } from 'react';
import {
  FlaskConical,
  Binary,
  Dna,
  Award,
  Search,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(skillCategories[0].id);
  const [searchSkill, setSearchSkill] = useState<string>('');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'FlaskConical':
        return <FlaskConical className="w-4 h-4 text-white" />;
      case 'Binary':
        return <Binary className="w-4 h-4 text-white" />;
      case 'Dna':
        return <Dna className="w-4 h-4 text-white" />;
      case 'Award':
        return <Award className="w-4 h-4 text-white" />;
      default:
        return <Cpu className="w-4 h-4 text-white" />;
    }
  };

  const isSearching = searchSkill.trim().length > 0;
  
  const allFilteredSkills = isSearching
    ? skillCategories.flatMap((cat) =>
        cat.skills
          .filter(
            (s) =>
              s.name.toLowerCase().includes(searchSkill.toLowerCase()) ||
              (s.context && s.context.toLowerCase().includes(searchSkill.toLowerCase()))
          )
          .map((s) => ({ ...s, categoryTitle: cat.title }))
      )
    : [];

  const currentCategory = skillCategories.find((c) => c.id === activeTab) || skillCategories[0];

  return (
    <section id="skills" className="py-24 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[#71717A] uppercase text-xs tracking-[0.3em] font-semibold mb-3">
              Core Competencies
            </h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
              Skills & Scientific Toolchain
            </h3>
            <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
              Synthesizing bench-top experimental protocols, ISO regulatory standards, and computational algorithms.
            </p>
          </div>

          {/* Quick Skill Search */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#52525B] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="skills-search-input"
              value={searchSkill}
              onChange={(e) => setSearchSkill(e.target.value)}
              placeholder="Search skill (e.g. Python, Orbitrap)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#141416] border border-[#27272A] text-xs text-[#E4E4E7] placeholder-[#52525B] focus:border-[#E34234] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* If Searching, show universal matches */}
        {isSearching ? (
          <div className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#71717A] uppercase tracking-wider">
                {allFilteredSkills.length} matches for "{searchSkill}"
              </span>
              <button
                onClick={() => setSearchSkill('')}
                className="text-xs text-white hover:underline uppercase tracking-wider"
              >
                Clear Search
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {allFilteredSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#141416] border border-[#27272A] hover:border-[#3F3F46] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium text-white">{skill.name}</span>
                    <span className="px-2 py-0.5 text-[10px] font-mono uppercase bg-[#0A0A0B] text-[#A1A1AA] border border-[#27272A]">
                      {skill.type || 'technique'}
                    </span>
                  </div>
                  {skill.context && (
                    <p className="mt-2 text-xs text-[#71717A] leading-relaxed font-mono">
                      {skill.context}
                    </p>
                  )}
                  <span className="mt-3 block text-[10px] font-mono uppercase text-[#52525B]">
                    in {skill.categoryTitle}
                  </span>
                </div>
              ))}
            </div>

            {allFilteredSkills.length === 0 && (
              <div className="py-16 text-center text-[#71717A] bg-[#141416] border border-[#27272A]">
                <p className="text-xs uppercase tracking-wider">No skills found matching "{searchSkill}".</p>
              </div>
            )}
          </div>
        ) : (
          /* Tabbed Category Layout */
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Category Navigation Side Menu */}
            <div className="lg:col-span-4 space-y-2">
              {skillCategories.map((cat) => {
                const isActive = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`skill-tab-${cat.id}`}
                    onClick={() => setActiveTab(cat.id)}
                    className={`w-full text-left p-5 border transition-colors cursor-pointer flex items-start gap-4 ${
                      isActive
                        ? 'bg-[#141416] border-l-2 border-l-[#E34234] border-y-[#27272A] border-r-[#27272A] text-white'
                        : 'bg-[#141416]/40 border-[#27272A] text-[#71717A] hover:text-white hover:border-[#3F3F46]'
                    }`}
                  >
                    <div className="p-2 bg-[#0A0A0B] border border-[#27272A] shrink-0 mt-0.5">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <div>
                      <h4
                        className={`text-sm font-medium tracking-tight ${
                          isActive ? 'text-white' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {cat.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#71717A] leading-relaxed line-clamp-2">
                        {cat.description}
                      </p>
                      <span className="mt-2 inline-block text-[10px] font-mono uppercase text-[#52525B]">
                        {cat.skills.length} competencies
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detailed Skills Display */}
            <div className="lg:col-span-8 p-6 sm:p-8 bg-[#141416] border border-[#27272A]">
              <div className="flex items-center gap-4 pb-6 border-b border-[#1C1C1F]">
                <div className="p-2.5 bg-[#0A0A0B] border border-[#27272A] text-white">
                  {getCategoryIcon(currentCategory.iconName)}
                </div>
                <div>
                  <h4 className="text-xl font-light text-white tracking-tight">
                    {currentCategory.title}
                  </h4>
                  <p className="text-xs text-[#71717A] mt-0.5">
                    {currentCategory.description}
                  </p>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentCategory.skills.map((skill, index) => (
                  <div
                    key={index}
                    className="p-4 bg-[#0A0A0B] border border-[#27272A] hover:border-[#3F3F46] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E34234] shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-white">
                          {skill.name}
                        </span>
                      </div>
                      {skill.type && (
                        <span className="px-2 py-0.5 text-[9px] font-mono uppercase bg-[#141416] text-[#71717A] border border-[#27272A]">
                          {skill.type}
                        </span>
                      )}
                    </div>
                    {skill.context && (
                      <p className="mt-2 text-xs text-[#71717A] font-mono pl-5 leading-relaxed">
                        {skill.context}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
