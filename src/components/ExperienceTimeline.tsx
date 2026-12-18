import React, { useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { experienceData, educationData, trainingData } from '../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  return (
    <section id="experience" className="py-24 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header & Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white">
              Experience & Education
            </h3>
          </div>

          {/* Toggle Buttons */}
          <div className="flex items-center p-1 bg-[#141416] border border-[#27272A]">
            <button
              id="tab-experience-btn"
              onClick={() => setActiveTab('experience')}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'experience'
                  ? 'bg-white text-black'
                  : 'text-[#71717A] hover:text-white'
              }`}
            >
              {activeTab === 'experience' ? (
                <span className="w-1.5 h-1.5 rounded-full bg-[#E34234]" />
              ) : (
                <Briefcase className="w-3.5 h-3.5" />
              )}
              <span>Research & Laboratory</span>
            </button>

            <button
              id="tab-education-btn"
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === 'education'
                  ? 'bg-white text-black'
                  : 'text-[#71717A] hover:text-white'
              }`}
            >
              {activeTab === 'education' ? (
                <span className="w-1.5 h-1.5 rounded-full bg-[#E34234]" />
              ) : (
                <GraduationCap className="w-3.5 h-3.5" />
              )}
              <span>Degrees & Education</span>
            </button>
          </div>
        </div>

        {/* Content View */}
        <div className="mt-12">
          {activeTab === 'experience' ? (
            /* Experience Timeline */
            <div className="space-y-6">
              {experienceData.map((item) => (
                <div
                  key={item.id}
                  className="p-6 sm:p-8 bg-[#141416] border border-[#27272A] hover:border-[#3F3F46] transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-xl font-light text-white tracking-tight">
                          {item.role}
                        </h4>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase bg-[#1F1F23] text-white border border-[#27272A]">
                            {item.badge}
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase bg-[#0A0A0B] text-[#A1A1AA] border border-[#27272A]">
                          {item.type}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#E4E4E7]">
                        <span className="font-medium text-white">{item.organization}</span>
                        {item.department && (
                          <span className="text-[#71717A] text-xs hidden sm:inline">• {item.department}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[#71717A] shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#52525B]" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#52525B]" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <div className="mt-6 space-y-2.5">
                    {item.description.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        <ChevronRight className="w-3.5 h-3.5 text-[#E34234] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tooling / Skills Used */}
                  <div className="mt-6 pt-5 border-t border-[#1C1C1F] flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono uppercase text-[#71717A] mr-2">Competencies:</span>
                    {item.skillsUsed.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 text-[10px] font-mono uppercase bg-[#0A0A0B] text-[#A1A1AA] border border-[#27272A]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Education View */
            <div className="space-y-6">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="p-6 sm:p-8 bg-[#141416] border border-[#27272A] hover:border-[#3F3F46] transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h4 className="text-xl font-light text-white tracking-tight">
                          {edu.degree}
                        </h4>
                      </div>
                      <div className="mt-1 text-sm font-medium text-white">
                        {edu.institution}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-[#71717A] shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#52525B]" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#52525B]" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Honors & Academic Standing */}
                  {(edu.grade || edu.honors) && (
                    <div className="mt-5 p-4 bg-[#0A0A0B] border border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-[#71717A] block">Academic Standing</span>
                        <strong className="text-base text-white font-medium">{edu.grade}</strong>
                      </div>
                      {edu.honors && (
                        <div className="text-xs text-white font-mono sm:text-right">
                          {edu.honors}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Thesis information */}
                  {edu.thesis && (
                    <div className="mt-4 p-4 bg-[#0A0A0B] border border-[#27272A] text-xs sm:text-sm text-[#A1A1AA]">
                      <div className="flex items-center gap-2 text-white font-semibold mb-1 font-mono text-xs uppercase tracking-wider">
                        <BookOpen className="w-3.5 h-3.5 text-[#A1A1AA]" />
                        <span>Undergraduate Thesis (Outstanding Thesis Award)</span>
                      </div>
                      <p className="italic text-[#E4E4E7]">
                        "{edu.thesis}"
                      </p>
                    </div>
                  )}

                  {/* Focus areas */}
                  <div className="mt-6">
                    <span className="text-[10px] font-mono uppercase text-[#71717A] block mb-3 font-semibold tracking-wider">
                      Curriculum & Focus Areas:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {edu.focusAreas.map((area, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 text-xs text-[#A1A1AA] bg-[#0A0A0B] p-3 border border-[#27272A]"
                        >
                          <span className="w-1.5 h-1.5 bg-white shrink-0" />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {/* Training */}
              <div className="pt-6">
                <h4 className="text-xl font-light text-white tracking-tight mb-4">Training</h4>
                <div className="divide-y divide-[#1C1C1F] border-y border-[#1C1C1F]">
                  {trainingData.map((t) => (
                    <div key={t.id} className="py-4 flex flex-col md:flex-row md:items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-medium text-white">{t.title}</div>
                        <div className="text-xs text-[#A1A1AA]">{t.institution}</div>
                        {t.summary && (
                          <p className="mt-1 text-xs text-[#71717A] leading-relaxed max-w-3xl">{t.summary}</p>
                        )}
                      </div>
                      <div className="text-xs text-[#71717A] shrink-0 md:text-right">
                        <div>{t.period}</div>
                        <div>{t.location}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
