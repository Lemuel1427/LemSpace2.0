import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowRight,
  ExternalLink,
  Award
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    'All',
    'Nanotechnology',
    'Computational & ML',
    'Metabolomics & Drug Discovery',
    'Omics & Proteomics',
    'Community & Data Systems'
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tools.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[#71717A] uppercase text-xs tracking-[0.3em] font-semibold mb-3">
              Research Showcase
            </h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
              Selected Works & Publications
            </h3>
            <p className="mt-3 text-[#A1A1AA] text-base leading-relaxed">
              Peer-reviewed publications, algorithmic deconvolution engines, and high-throughput omics investigations.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#52525B] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="projects-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword, tool..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#141416] border border-[#27272A] text-xs text-[#E4E4E7] placeholder-[#52525B] focus:border-[#E34234] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-btn-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === cat
                  ? 'bg-white text-black'
                  : 'bg-[#141416] text-[#71717A] hover:text-white border border-[#27272A]'
              }`}
            >
              {selectedCategory === cat && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#E34234]" />
              )}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="group relative bg-[#141416] border border-[#27272A] p-6 hover:border-[#3F3F46] transition-colors flex flex-col justify-between"
              >
                <div>
                  {/* Metadata Header */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] text-[#52525B] uppercase tracking-widest font-mono">
                      {project.date} — {project.category}
                    </span>
                    <span className="text-[10px] text-[#A1A1AA] uppercase font-mono px-2 py-0.5 bg-[#1F1F23] border border-[#27272A]">
                      {project.status.split('/')[0].trim()}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h4 className="text-base sm:text-lg font-medium text-white mb-1 leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-xs text-[#71717A] leading-relaxed mb-3 line-clamp-1">
                    {project.subtitle}
                  </p>

                  {/* Publication Banner */}
                  {project.publicationInfo && (
                    <div className="mb-3 px-2.5 py-1.5 bg-[#1C1C1F] border border-[#27272A] flex items-center gap-2 text-[11px] text-white">
                      <Award className="w-3.5 h-3.5 text-[#A1A1AA] shrink-0" />
                      <span className="truncate font-mono">{project.publicationInfo.publisher || project.publicationInfo.award}</span>
                    </div>
                  )}

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Tools Strip */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 text-[10px] uppercase font-mono bg-[#0A0A0B] text-[#71717A] border border-[#27272A]"
                      >
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 4 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-mono text-[#52525B]">
                        +{project.tools.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress / Accent Line & Footer */}
                <div className="mt-6 pt-4 border-t border-[#1C1C1F]">
                  <div className="w-full h-1 bg-[#27272A] overflow-hidden mb-4">
                    <div
                      className="h-full bg-white transition-all duration-300 group-hover:bg-[#E34234]"
                      style={{ width: `${60 + (idx % 3) * 20}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#52525B] font-mono text-[11px]">
                      Role: {project.role.split('&')[0].trim()}
                    </span>

                    <button
                      onClick={() => setActiveProject(project)}
                      id={`project-details-btn-${project.id}`}
                      className="text-white font-bold uppercase tracking-wider text-[11px] hover:text-[#E34234] transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-16 text-center text-[#71717A] bg-[#141416] border border-[#27272A] mt-8">
            <p className="text-xs uppercase tracking-wider">No research projects match your search query.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 text-xs uppercase tracking-wider text-black bg-white font-bold hover:bg-[#D4D4D8]"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Modal View */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
