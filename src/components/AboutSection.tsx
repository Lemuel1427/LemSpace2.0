import React from 'react';
import {
  FlaskConical,
  Binary,
  Layers,
  ShieldCheck,
  Music,
  Globe2,
  CheckCircle2
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: FlaskConical,
      title: 'Targeted Proteomics & Mass Spectrometry',
      description:
        'Hands-on operation of Thermo Scientific Orbitrap Fusion Lumos Tribrid MS and Dionex UltiMate 3000 UHPLC. Expert in Ni-NTA/Fe3+ IMAC phosphopeptide enrichment, StageTip desalting, and LC gradient optimization via Skyline and Proteome Discoverer.'
    },
    {
      icon: Binary,
      title: 'Computational Omics & Deconvolution Algorithms',
      description:
        'Specialized in developing mathematical pipelines in Python (NumPy, SciPy) and R (Bioconductor). Built non-negative least squares (NNLS) deconvolution engines with Bayesian Information Criterion (BIC) penalties for 15N isotopic labeling quantification.'
    },
    {
      icon: Layers,
      title: 'Nanocarriers & In Vitro Oncology Therapeutics',
      description:
        'Design and characterization of bean-derived liprotide nanocarriers (mung bean & soybean protein assemblies) to solubilize and deliver curcumin against HT-29 colorectal cancer cells, accepted in Springer Nature Chemical Papers.'
    },
    {
      icon: ShieldCheck,
      title: 'Regulatory Quality & Standardized Operations',
      description:
        'Trained under ISO/IEC 17025:2017 laboratory management systems, ALCOA+ Good Documentation Practices (GDP), OECD Good Laboratory Practices (GLP), and ICH analytical method validation on HPLC instrumentation.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0A0A0B] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <h2 className="text-[#71717A] uppercase text-xs tracking-[0.3em] font-semibold mb-3">
            Biography & Research Trajectory
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white leading-tight">
            Uniting Analytical Chemistry with <span className="font-normal text-white">High-Dimensional Data Science</span>
          </h3>
          <p className="mt-4 text-[#A1A1AA] text-base leading-relaxed">
            Registered Chemist (RCh) motivated to solve complex biochemical challenges by combining bench-top physical rigor with algorithmic machine learning and computational statistics.
          </p>
        </div>

        {/* Biography Deep Dive */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          <div className="lg:col-span-7 space-y-6 text-[#A1A1AA] leading-relaxed text-sm sm:text-base">
            <p>
              My research journey began at <strong className="text-white font-medium">De La Salle University - Manila</strong>, where I graduated <strong className="text-white font-medium">Magna Cum Laude (cGPA 3.7 / 4.0)</strong> with a B.S. in Biochemistry and a Minor in Data Science. My undergraduate thesis on bean-derived liprotide nanocarriers earned the <strong className="text-white font-medium">Outstanding Undergraduate Thesis Award</strong> and was accepted for publication in <em className="text-[#E4E4E7]">Chemical Papers (Springer Nature)</em>.
            </p>
            <p>
              To expand my technical capabilities in high-throughput structural biology, I completed specialized proteomics research at <strong className="text-white font-medium">Academia Sinica Institute of Chemistry (Taipei, Taiwan)</strong> in the Laboratory of Biological Mass Spectrometry. There, I characterized lung adenocarcinoma phosphoproteomes using the Thermo Orbitrap Fusion Lumos Tribrid and built computational tools implementing <strong className="text-white font-medium">NNLS deconvolution with BIC regularization</strong>.
            </p>
            <p>
              Currently, I am advancing my studies as a <strong className="text-white font-medium">Master of Science in Data Science</strong> student at DLSU Manila while co-investigating botanical metabolomic discovery projects funded by the Philippine Institute of Traditional and Alternative Health Care (PITAHC) at the University of the Philippines Manila.
            </p>
            <p>
              Throughout my data science journey, I have co-developed diverse machine learning systems—from similarity-based medicine recommenders with cosine metrics and regional energy analytics dashboards, to convolutional neural networks (CNNs) for satellite wildfire risk prediction and ensemble classifiers for competitive game outcome forecasting.
            </p>

            {/* Language & Extracurricular Highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#141416] border border-[#27272A]">
                <div className="flex items-center gap-2 text-white text-xs font-semibold mb-3 tracking-wider uppercase font-mono">
                  <Globe2 className="w-3.5 h-3.5 text-[#71717A]" />
                  <span>Language Skills</span>
                </div>
                <div className="space-y-2 text-xs text-[#A1A1AA]">
                  <div className="flex justify-between">
                    <span>English & Filipino</span>
                    <span className="text-white font-mono">Bilingual / Native</span>
                  </div>
                  <div className="flex justify-between">
                    <span>French</span>
                    <span className="text-[#71717A] font-mono">A2 / B1 (Reading)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Japanese</span>
                    <span className="text-[#71717A] font-mono">A1 / A2 (Elementary)</span>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-[#141416] border border-[#27272A]">
                <div className="flex items-center gap-2 text-white text-xs font-semibold mb-3 tracking-wider uppercase font-mono">
                  <Music className="w-3.5 h-3.5 text-[#71717A]" />
                  <span>Artistic Craft</span>
                </div>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  First Violinist (<span className="text-white font-medium">Violino Primo</span>) with the CBBC Symphony Orchestra and former La Salle Green Hills Orchestra violinist & Tenor.
                </p>
              </div>
            </div>
          </div>

          {/* Core Technical Pillars */}
          <div className="lg:col-span-5 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-[#71717A] font-mono mb-4">
              Technical Competencies
            </h3>

            {pillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-5 bg-[#141416] border border-[#27272A] hover:border-[#3F3F46] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-[#1F1F23] border border-[#27272A] text-white shrink-0 mt-0.5">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-white tracking-tight">
                        {pillar.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-[#71717A] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
