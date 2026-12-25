import { Project, ExperienceItem, EducationItem, TrainingItem, MembershipItem, SkillCategory, CertificationItem, AwardItem } from '../types';

export const personalInfo = {
  name: "Lemuel Angelo Rayel",
  fullBio: `I am a Registered Chemist and a Data Science graduate student from the Philippines, drawn to the place where experimental and computational biochemistry meet data science.

I've always loved the bench, where I could wield chemical principles to develop concrete solutions for clinical problems. But inside, I still wondered about the deeper known unknowns, such as why proteins and small molecules interact the way they do, and what chemistry drives the effects we see. Soon, I got just as curious about the unknown unknowns, the patterns and anomalies hiding in all the molecular data we collect. I could never pick just one to study. So, I didn't.`,
  email: "lemuel.rayel@gmail.com",
  location: "San Pedro, Laguna & Manila, Philippines",
  linkedIn: "https://www.linkedin.com/in/lemuel-angelo-rayel"
};

export const projectsData: Project[] = [
  {
    id: "liprotides-curcumin",
    title: "Curcumin-Loaded Bean Liprotide Nanocarriers",
    subtitle: "Preparation & Cytotoxicity Evaluation Against HT-29 Colorectal Cancer Cells",
    category: "Nanotechnology & Materials",
    role: "Co-first Author (of 5) & Thesis Co-author",
    status: "Published",
    date: "2025 - 2026",
    summary: "Synthesized liprotides (protein-oleic acid complexes) from mung bean and soybean proteins, loaded them with curcumin, and tested their cytotoxicity against HT-29 colorectal cancer cells.",
    abstract: "Mung bean and soybean proteins were extracted by alkaline extraction and isoelectric precipitation, separated into albumin and globulin fractions, and complexed with oleic acid at 80 °C to form four liprotides. Complexation was confirmed by ATR-FTIR (including Amide I secondary structure analysis), DSC, and turbidity. Curcumin was encapsulated by spontaneous hydrophobic interactions, with encapsulation efficiency measured by HPLC, and loaded carriers were imaged by TEM. Cytotoxicity against HT-29 cells was measured with the PrestoBlue assay.",
    methodologies: [
      "Protein extraction by alkaline extraction and isoelectric precipitation; albumin/globulin fractionation; Bradford assay",
      "Liprotide synthesis with oleic acid at 80 °C and lyophilization",
      "ATR-FTIR with Amide I secondary structure deconvolution, DSC, and turbidity assay",
      "HPLC-DAD quantification of curcumin encapsulation efficiency; TEM imaging",
      "PrestoBlue cell viability assay on HT-29 colorectal adenocarcinoma cells"
    ],
    tools: ["Agilent 1260 Infinity II HPLC-DAD", "Shimadzu IRSpirit ATR-FTIR", "TA Instruments DSC 25", "FLUOstar Omega Microplate Reader", "Telstar LyoQuest Freeze Dryer", "UV-Vis Spectroscopy"],
    keyOutcomes: [
      "Published in Chemical Papers (Springer Nature) as co-first author (of 5)",
      "Mung bean albumin liprotides showed the highest curcumin encapsulation efficiency (91%)",
      "Soybean globulin liprotides reduced HT-29 viability to 67.43 ± 1.01% alone and 61.33 ± 2.68% with curcumin after 24 h",
      "Received the Outstanding Undergraduate Thesis Award at De La Salle University - Manila"
    ],
    publicationInfo: {
      doi: "https://doi.org/10.1007/s11696-026-05493-y",
      journal: "Chemical Papers",
      publisher: "Springer Nature",
      authorship: "Co-first author (of 5)"
    }
  },
  {
    id: "nnls-15n-deconvolution",
    title: "^15^N Labeling-Efficiency App",
    subtitle: "NNLS Deconvolution with a BIC Penalty",
    category: "Computational & ML",
    role: "Developer",
    status: "Completed Project",
    date: "2026",
    summary: "Rebuilt the deconvolution in a prototype Python/Streamlit tool that measures ^15^N isotopic labeling efficiency in heavy peptide internal standards for targeted proteomics.",
    abstract: "Conducted at Academia Sinica Institute of Chemistry (Taipei, Taiwan). The prototype assumed only one or two labeling populations. I replaced that with NNLS deconvolution across a 0-100% labeling grid, with a Bayesian Information Criterion (BIC) penalty to prevent overfitting to noise, and added bootstrap confidence estimates and 300 DPI figure exports.",
    methodologies: [
      "Non-Negative Least Squares (NNLS) constrained matrix deconvolution",
      "Bayesian Information Criterion (BIC) model complexity regularization",
      "Intensity weighting to correct for detector noise bias",
      "Bootstrap resampling for empirical confidence interval calculation",
      "One-command diagnostics and validation suite; nine software defects fixed"
    ],
    tools: ["Python", "Streamlit", "NumPy", "SciPy", "Matplotlib", "Skyline", "Thermo Proteome Discoverer"],
    keyOutcomes: [
      "Resolved mixed labeling populations without assuming how many there are",
      "Raised figure exports to 300 DPI",
      "Reduced quantitative error in heavy peptide spike-in standards for MRM-HR workflows"
    ]
  },
  {
    id: "emc-3p-poisonous-plants",
    title: "Integrative Omics of Philippine Poisonous Plants (EMC-3P)",
    subtitle: "Proposal: Ethnobotanical, Metabolomic & Cytotoxic Evaluation for Anticancer Lead Discovery",
    category: "Metabolomics & Drug Discovery",
    role: "Proposal Co-author (with F. M. Heralde III, UP Manila)",
    status: "Proposed",
    date: "2025",
    summary: "Co-wrote a research proposal to PITAHC for an ethnobotanical, metabolomic, and cytotoxic evaluation of Philippine poisonous plants as sources of anticancer leads.",
    abstract: "A 15-month project proposed to the Philippine Institute of Traditional and Alternative Health Care (PITAHC) by the Department of Biochemistry and Molecular Biology, College of Medicine, UP Manila. It plans to document the traditional uses and toxicity of about 50 poisonous Philippine plants, authenticate species by DNA barcoding, generate metabolomic profiles, and evaluate anticancer activity. My part was synthesizing the ethnopharmacological literature and co-writing the proposal.",
    methodologies: [],
    tools: [],
    keyOutcomes: []
  },
  {
    id: "garlic-development-program",
    title: "Garlic Applied Research from the Local Ilocos Cultivar (GARLIC) Development Program",
    subtitle: "Proposal: Anti-hypertensive and Cholesterol-Lowering Formulation from Ilocos Pink Garlic",
    category: "Metabolomics & Drug Discovery",
    role: "Proposal Co-author",
    status: "Proposed",
    date: "2025 - 2026",
    summary: "Co-wrote a three-project program proposal to PITAHC for developing a standardized dosage form from the Ilocos Pink variety of *Allium sativum*.",
    abstract: "A program proposed to PITAHC by UP Manila (Department of Biochemistry and Molecular Biology; Institute of Pharmaceutical Sciences, NIH) with Herbanext Laboratories. It plans three projects: GARLICHEM (lead compound identification and chemical mapping by bioassay-guided fractionation), GARLIFORM (formulation of anti-hypertensives), and GARLISAFE (initial safety evaluation), aiming for a dosage form of Ilocos Pink *Allium sativum* with anti-hypertensive and cholesterol-lowering activity.",
    methodologies: [],
    tools: [],
    keyOutcomes: []
  },
  {
    id: "pc9-proteomics-lcms",
    title: "Proteome and Phosphoproteome of PC9 Lung Adenocarcinoma Cells",
    subtitle: "From Cell Lysis to Kinase Activity Inference",
    category: "Omics",
    role: "Proteomics Laboratory Intern (Academia Sinica)",
    status: "Completed Project",
    date: "2026",
    summary: "Prepared PC9 lung adenocarcinoma samples from cell lysis to phosphopeptide enrichment, acquired them on an Orbitrap Fusion Lumos, and analyzed the proteome and phosphoproteome in R.",
    abstract: "PC9 cells carry an activating EGFR mutation. I lysed the cells (SDC/SLS buffer, heat, sonication), precipitated and quantified the proteins, reduced and alkylated them, digested with Lys-C/trypsin, desalted on C~18~ StageTips, and enriched phosphopeptides by Ni-NTA/Fe^3+^ IMAC. Triplicate proteome and phosphoproteome runs were acquired by DDA and searched in Proteome Discoverer, then analyzed in R for reproducibility, phosphosite characterization, functional enrichment, and kinase activity.",
    methodologies: [
      "SDC/SLS lysis, CHCl~3~/MeOH precipitation, BCA quantification, TCEP/IAM reduction and alkylation, Lys-C/trypsin digestion",
      "C~18~ StageTip desalting; Ni-NTA/Fe^3+^ IMAC phosphopeptide enrichment with SDB-XC desalting",
      "DDA on a Dionex UltiMate 3000 UHPLC with an Orbitrap Fusion Lumos; Proteome Discoverer (Sequest HT, Percolator, IMP-ptmRS)",
      "Replicate reproducibility (Pearson correlation, PCA); phosphosites filtered at ≥75% localization probability and normalized to parent-protein abundance",
      "GO/KEGG enrichment and kinase-substrate enrichment analysis (KSEA) in R"
    ],
    tools: ["Thermo Orbitrap Fusion Lumos", "Dionex UltiMate 3000", "Xcalibur", "Proteome Discoverer", "R", "Bioconductor"],
    keyOutcomes: [
      "Inferred kinase activity with KSEA and linked the findings (e.g., endocytosis, glycolysis) to EGFR-mutant PC9 biology"
    ]
  },
  {
    id: "lc-method-selection-skyline",
    title: "Selecting an LC Gradient for Targeted Peptide Quantification",
    subtitle: "A Skyline Comparison of Five Targeted LC-MS Methods",
    category: "Omics",
    role: "Proteomics Laboratory Intern (Academia Sinica)",
    status: "Completed Project",
    date: "2026",
    summary: "Compared five LC gradient methods in Skyline to find which gives the most accurate, confident, and sensitive quantification of a targeted peptide panel in a PC9 membrane digest.",
    abstract: "A PC9 membrane digest was spiked with a synthetic panel of 54 heavy-labeled peptides and measured by targeted MRM-HR with five LC gradients (two 23-minute and three 35-minute programs). I reviewed and integrated the peaks in Skyline, filtered them on isotope dot product, mass error, and library dot product, scored each method's accuracy against the cross-method consensus light-to-heavy ratio, and ranked the methods on accuracy and identification confidence, with signal intensity and retention time as tie-breakers.",
    methodologies: [
      "Targeted MRM-HR of light/heavy peptide pairs with parallel Glu-C and Lys-C spectral libraries",
      "Manual peak review and integration in Skyline",
      "Quality filters: idotp ≥ 0.90, mass error within 10 ppm, library dot product ≥ 0.80",
      "Consensus accuracy from the median log~2~ light-to-heavy ratio across methods; composite ranking in R"
    ],
    tools: ["Skyline", "R", "Excel"],
    keyOutcomes: [
      "The longer, shallower 35-minute gradients beat the 23-minute gradients on every metric",
      "Recommended one 35-minute gradient for the closest agreement with the consensus ratio and the strongest signal",
      "Noted the trade-offs: later retention times and a longer run per injection"
    ]
  },
  {
    id: "lung-cancer-rewiring",
    title: "Differential Correlation Rewiring Across Four Lung Cancer Proteomic Cohorts",
    subtitle: "Network Rewiring, Benchmarking, and Biomarker Nomination",
    category: "Omics",
    role: "Proteomics Laboratory Intern (Academia Sinica)",
    status: "Completed Project",
    date: "2026",
    summary: "Designed and ran a full pipeline comparing differential correlation (rewiring) networks across four lung cancer proteomic cohorts and 11 group contrasts.",
    abstract: "Built Spearman correlation networks and tested differential correlation with Fisher's z / Bonett-Wright tests (with an exact permutation fallback for the n = 4 per group dataset). Benchmarked the rewiring signal against differential abundance, WGCNA modules, and STRING interactions, then nominated rewired composite biomarkers. All code and figures were produced in R.",
    methodologies: [
      "Spearman correlation networks with Fisher's z / Bonett-Wright differential-correlation testing",
      "Four hub-centrality definitions, housekeeping filtering, KNN imputation, and size-weighted enrichment nulls",
      "Benchmarking against differential abundance, WGCNA modules, and STRING; Reactome/KEGG/GO enrichment",
      "Nested cross-validated classifiers (random forest, elastic-net, linear SVM) with size-matched random-feature controls",
      "DGIdb druggability screening and consensus-clustering subgroup discovery"
    ],
    tools: ["R", "WGCNA", "STRING", "DGIdb", "Random Forest", "Elastic-Net", "SVM"],
    keyOutcomes: [
      "In chromosomally unstable lung adenocarcinoma, most significant rewired pairs reversed direction rather than just weakening",
      "Adding rewired proteins to abundance features raised classifier AUC from about 0.88 to 0.96 in one cohort, while abundance alone stayed ahead in another",
      "Nominated rewired composite biomarkers and screened them for druggability",
      "Produced a complete methodological report"
    ]
  },
  {
    id: "ripk1-kinase-networks",
    title: "Structural and Energy Network Studies of the RIPK1 Kinase Domain",
    subtitle: "Molecular Dynamics of a Cell Death Switch",
    category: "Computational & ML",
    role: "Primary Researcher & 1st Author",
    status: "Active Research",
    date: "2025 - Current",
    summary: "All-atom molecular dynamics of the RIPK1 kinase domain, analyzed through structural dynamics and residue interaction energy networks.",
    abstract: "Receptor-interacting serine/threonine-protein kinase 1 (RIPK1) acts as a master switch between cell survival and cell death. This study uses molecular dynamics simulations of the RIPK1 kinase domain to characterize its conformational dynamics and the residue interaction energy networks that hold its structure together.",
    methodologies: [
      "System preparation via CHARMM-GUI and molecular dynamics simulations in GROMACS",
      "Principal component analysis of conformational dynamics",
      "Inter-chain contact and hydrogen bond analysis",
      "Residue interaction energy network analysis"
    ],
    tools: ["GROMACS", "CHARMM-GUI", "PyMOL", "Python"],
    keyOutcomes: [
      "The two kinase domains stayed in contact throughout but reorganized their interface, and in one run, one chain shifted at its αC helix and activation loop",
      "Within each domain, the residue interaction energy networks are dominated by conserved salt bridges and charged residues",
      "Two manuscripts in preparation as 1st author"
    ]
  },
  {
    id: "hint1-ligand-recognition",
    title: "Ligand Recognition, Binding Dynamics, and Energetics in Human HINT1",
    subtitle: "Computational Characterization of a Ligand-Binding Protein",
    category: "Computational & ML",
    role: "Co-author (2nd of 2 authors)",
    status: "Active Research",
    date: "Current",
    summary: "Computational characterization of how human HINT1 recognizes and binds its ligands, including molecular docking.",
    abstract: "Primary research on ligand recognition, binding dynamics, and energetics in human histidine triad nucleotide-binding protein 1 (HINT1), combining molecular docking with structural analysis of the bound complexes.",
    methodologies: [
      "Molecular docking of ligands to human HINT1",
      "Analysis of binding dynamics and energetics"
    ],
    tools: ["AutoDock Tools", "SwissDock", "PyMOL"],
    keyOutcomes: [
      "Ongoing primary research (2nd of 2 authors)"
    ]
  },
  {
    id: "digital-census-dlsu",
    title: "Digital Census & Governance Analytics Platform",
    subtitle: "Digital Records for 1,000+ Residents of Barangay 675",
    category: "Community & Data Systems",
    role: "Service-Learning Program Worker",
    status: "Completed Project",
    date: "2023 - 2024",
    summary: "Built and launched a digital census platform for Barangay 675 Paco, Manila, moving from manual records to a centralized digital system for data-driven resource allocation.",
    abstract: "Done with the De La Salle University Center for Social Concern and Action (COSCA). Conducted field stakeholder mapping, standardized data entry protocols, and trained local officials on data security.",
    methodologies: [
      "Field stakeholder mapping and semi-structured community interviews",
      "Standardized data entry protocols for the census platform",
      "Technical training and data governance protocols for local officials"
    ],
    tools: ["Google Forms"],
    keyOutcomes: [
      "Moved over 1,000 resident records into a digital system",
      "Enabled data-driven resource allocation by moving from manual records to a centralized digital system"
    ]
  },
  {
    id: "medicine-recommender",
    title: "Medicine Recommender System",
    subtitle: "Content-Based Recommendations from Uses, Side Effects, and Substitutes",
    category: "Computational & ML",
    role: "Co-developer",
    status: "Completed Project",
    date: "2025",
    summary: "Built a medicine recommender that suggests alternatives using cosine similarity over each drug's uses, side effects, and substitutes.",
    abstract: "For people outside the medical field, choosing between medicines with complex names and compositions is hard. Using the Kaggle dataset 250K Medicines - Usage, Side Effects, and Substitutes (cleaned to a 10,000-medicine subset), the group built a content-based recommender that ranks alternative medicines by cosine similarity of their uses, side effects, and substitutes, and matched medicine names to prices scraped from Philippine pharmacy websites.",
    methodologies: [
      "Cleaning and text standardization of the 250K Medicines dataset",
      "Scraping Philippine pharmacy prices and matching them to medicine names",
      "Feature construction from uses, side effects, and substitutes",
      "Content-based recommendation ranked by cosine similarity"
    ],
    tools: ["Python", "Pandas", "Scikit-Learn", "Web Scraping"],
    keyOutcomes: [
      "Built a working recommender that suggests alternative medicines for a given drug"
    ]
  },
  {
    id: "energy-utilization-sea",
    title: "ASEAN PowerPulse: Energy Trends Dashboard",
    subtitle: "Interactive Dashboard of Philippine and Southeast Asian Energy Data",
    category: "Community & Data Systems",
    role: "Co-developer",
    status: "Completed Project",
    date: "2025",
    summary: "Co-developed an interactive dashboard of energy trends in the Philippines and Southeast Asia for energy policymakers.",
    abstract: "Energy data for the region are scattered across sources that are outdated, static, or cover few countries. The group combined the Our World in Data energy dataset (21,813 observations) with Philippine Power Statistics on regional electrification (17 regions, 2000 to 2023) and GeoJSON maps, prototyped the design in Figma, and built a dashboard with a Southeast Asia view and a Philippines view.",
    methodologies: [
      "Merging OWID energy data, Philippine Power Statistics, and GeoJSON boundaries",
      "Choropleth maps, GDP vs energy consumption scatter plots, and generation bar charts",
      "Linked views, metric tabs for dynamic filtering, and zoom",
      "Prototyping in Figma before building the app"
    ],
    tools: ["Python", "Pandas", "GeoJSON", "Figma"],
    keyOutcomes: [
      "Delivered a dashboard covering electrification rates, consumption trends, production mix, and renewable growth"
    ]
  },
  {
    id: "wildfire-cnn-prediction",
    title: "Wildfire Prediction from Satellite Images",
    subtitle: "Convolutional Neural Network for Wildfire Risk in Canadian Regions",
    category: "Computational & ML",
    role: "Co-developer",
    status: "Completed Project",
    date: "2024",
    summary: "Co-built a convolutional neural network that classifies satellite images of Canadian regions as wildfire or no wildfire, reaching 90.5% test accuracy.",
    abstract: "Wildfires are increasing in area and severity with climate change. This study trained a CNN on labeled satellite images (wildfire and no wildfire) of Canadian regions, split 70/15/15 into training, validation, and test sets. Images were resized from 350 x 350 to 256 x 256 pixels and augmented to reduce overfitting.",
    methodologies: [
      "Image preprocessing: resizing to 256 x 256 and augmentation (flips, rotations up to 45°, brightness, contrast, saturation, and hue changes)",
      "CNN with convolution, ReLU, max pooling, and dropout layers in PyTorch",
      "Learning-rate scheduling on validation loss",
      "Evaluation with precision, recall, F1 score, and confusion matrix"
    ],
    tools: ["Python", "PyTorch", "torchvision", "Scikit-Learn", "Matplotlib", "Seaborn"],
    keyOutcomes: [
      "90.5% accuracy on the test images",
      "Wildfire class: 89.25% precision, 93.76% recall, 91.45% F1 score"
    ]
  },
  {
    id: "gcms-alcoholic-beverages",
    title: "GC-MS Metabolomics in the Analysis of Alcoholic Beverages",
    subtitle: "Manuscript Under Review",
    category: "Metabolomics & Drug Discovery",
    role: "1st Author (1st of 6 authors)",
    status: "Under Review",
    date: "Current",
    summary: "GC-MS metabolomics applied to the analysis of alcoholic beverages.",
    abstract: "Manuscript on GC-MS metabolomics in the analysis of alcoholic beverages, currently under review.",
    methodologies: [
      "GC-MS metabolomic analysis"
    ],
    tools: ["GC-MS"],
    keyOutcomes: [
      "Manuscript under review (1st of 6 authors)"
    ]
  },
  {
    id: "chitosan-nanocomposites-review",
    title: "Chitosan/Inorganic Nanocomposites for Anticancer Applications",
    subtitle: "Research Review",
    category: "Nanotechnology & Materials",
    role: "Lead Collaborator",
    status: "Active Research",
    date: "Current",
    summary: "Research review of chitosan/inorganic nanocomposites for anticancer applications.",
    abstract: "Ongoing research review of chitosan/inorganic nanocomposites and their anticancer applications.",
    methodologies: [
      "Systematic literature review"
    ],
    tools: ["Literature Review"],
    keyOutcomes: [
      "Review in progress (lead collaborator)"
    ]
  },
  {
    id: "anionic-polysaccharide-review",
    title: "Anionic Polysaccharides/Inorganic Nanocomposites for Anticancer Applications",
    subtitle: "Research Review",
    category: "Nanotechnology & Materials",
    role: "Lead Collaborator",
    status: "Active Research",
    date: "Current",
    summary: "Research review of anionic polysaccharide/inorganic nanocomposites for anticancer applications.",
    abstract: "Ongoing research review of anionic polysaccharide/inorganic nanocomposites and their anticancer applications.",
    methodologies: [
      "Systematic literature review"
    ],
    tools: ["Literature Review"],
    keyOutcomes: [
      "Review in progress (lead collaborator)"
    ]
  },
  {
    id: "gci-home-credit",
    title: "Home Credit Default Risk and Telecom Customer Retention Analysis",
    subtitle: "GCI World 2026, Matsuo-Iwasawa Laboratory, The University of Tokyo",
    category: "Computational & ML",
    role: "Participant, GCI World 2026",
    status: "Completed Project",
    date: "2026",
    summary: "Built a loan repayment risk prediction workflow for the Home Credit Default Risk competition and a data-informed proposal for keeping telecom customers who are down to their last active line.",
    abstract: "For the Home Credit Default Risk competition, engineered tabular features and compared multiple model families through validation, exploring feature engineering, hyperparameter tuning, and ensembles. For the final business assignment, analyzed churn in the course's telecom customer records and proposed check-in calls for household accounts down to one active line, with a break-even cost estimate and a randomized trial plan set against the Philippine telecom market.",
    methodologies: [
      "Feature engineering on tabular credit data",
      "Logistic regression, decision trees, histogram gradient boosting, LightGBM, CatBoost, and XGBoost",
      "Hyperparameter tuning and ensembles of complementary predictions",
      "Logistic regression, two-proportion sample size calculations, Wilson intervals, and bootstrap inference for the telecom proposal"
    ],
    tools: ["Python", "Pandas", "Scikit-Learn", "LightGBM", "CatBoost", "XGBoost"],
    keyOutcomes: [
      "Completed the competition and final business assignment deliverables"
    ]
  },
  {
    id: "water-hyacinth-fire-retardant",
    title: "Water Hyacinth (*Eichhornia crassipes*) as a Probable Fire Retardant for Cellulosic Materials",
    subtitle: "Research Completed (Unpublished)",
    category: "Nanotechnology & Materials",
    role: "1st Author (1st of 5 authors)",
    status: "Completed Project",
    date: "2021",
    summary: "Study of water hyacinth as a probable fire retardant for cellulosic materials.",
    abstract: "Completed research, unpublished, on utilizing water hyacinth (*Eichhornia crassipes*) as a probable fire retardant for cellulosic materials.",
    methodologies: [
      "Preparation and testing of water hyacinth-derived fire retardant"
    ],
    tools: ["Wet-Lab Testing"],
    keyOutcomes: [
      "Research completed (1st of 5 authors)"
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "academia-sinica",
    role: "Proteomics Laboratory Intern",
    organization: "Academia Sinica, Institute of Chemistry",
    department: "Yu-Ju Chen Lab",
    location: "Taipei, Taiwan",
    period: "Jun 2026 - Sep 2026",
    description: [
      "Extracted, digested, and purified PC9 lung adenocarcinoma proteins; isolated phosphopeptides using Ni-NTA/Fe^3+^ IMAC and StageTip micro-columns.",
      "Operated Thermo Scientific UltiMate 3000 UHPLC and Orbitrap Fusion Lumos Tribrid Mass Spectrometer with Xcalibur and Proteome Discoverer.",
      "Evaluated five LC gradient programs via targeted MRM-HR in Skyline with a 54-peptide spike-in panel and recommended the optimal method.",
      "Added NNLS deconvolution with a Bayesian Information Criterion (BIC) penalty to a prototype Python/Streamlit tool for ^15^N labeling efficiency, and fixed nine software defects.",
      "Designed a differential correlation (rewiring) pipeline across four lung cancer proteomic cohorts in R, benchmarked against differential abundance, WGCNA, and STRING, and nominated rewired composite biomarkers."
    ],
    skillsUsed: ["LC-MS/MS", "Orbitrap Fusion Lumos", "IMAC Phospho-enrichment", "Skyline", "Python", "Streamlit", "Proteome Discoverer", "RStudio"]
  },
  {
    id: "up-manila-ra",
    role: "Laboratory Research Assistant",
    organization: "University of the Philippines Manila",
    department: "Dept. of Biochemistry & Molecular Biology (Multi-omics Lab)",
    location: "City of Manila, Philippines",
    period: "Oct 2025 - Jan 2026",
    description: [
      "Co-wrote the GARLIC Development Program proposal to PITAHC for an anti-hypertensive and cholesterol-lowering formulation from Ilocos Pink *Allium sativum*.",
      "Contributed to the project 'Metabolomic Predictors of Preeclampsia in Filipino Pregnant Women'.",
      "Learned LC-MS data preprocessing, normalization, and GNPS/Cytoscape molecular networking."
    ],
    skillsUsed: ["LC-MS Metabolomics", "GNPS", "Cytoscape", "ProteoWizard", "Proposal Writing", "Clinical Data Analysis"]
  },
  {
    id: "up-manila-intern",
    role: "Chemistry Laboratory Intern",
    organization: "University of the Philippines Manila",
    department: "Dept. of Biochemistry & Molecular Biology (Multi-omics Lab)",
    location: "City of Manila, Philippines",
    period: "Sep 2025 - Dec 2025",
    description: [
      "Maintained and propagated mammalian cell lines (HEK293) and lung cancer cells (GL01) under strict aseptic BSL-2 conditions.",
      "Executed ELISA protocols for immune response biomarkers and performed TRIzol-based RNA extractions with spectrophotometric validation.",
      "Co-authored the EMC-3P proposal to PITAHC on Philippine poisonous plants for anticancer lead discovery, synthesizing the literature with internal ethnopharmacological findings."
    ],
    skillsUsed: ["Cell Culture (HEK293, GL01)", "ELISA", "RNA Extraction", "Spectrophotometry", "Aseptic Technique"]
  },
  {
    id: "xprt-analyst",
    role: "Pharmaceutical Laboratory Analyst Intern",
    organization: "XPRT Analytical Services Corporation",
    location: "Makati City, Philippines",
    period: "Jun 2025 - Aug 2025",
    description: [
      "Analyzed active pharmaceutical ingredients (APIs) in commercial formulations (tablets, injectables, creams) via Agilent HPLC in accordance with USP/NF.",
      "Conducted analytical method validation in accordance with ICH guidelines (linearity, accuracy, precision, specificity).",
      "Followed ISO/IEC 17025:2017 standards through environmental monitoring, reagent lifecycle management, chemical inventory, calibration logs, and hazardous waste disposal."
    ],
    skillsUsed: ["HPLC", "Method Validation (ICH)", "ISO/IEC 17025", "GLP/GDP", "Sample Preparation"]
  },
  {
    id: "dlsu-cosca",
    role: "Service-Learning Program Worker",
    organization: "DLSU Center for Social Concern and Action",
    department: "With the Dept. of English and Applied Linguistics & Dept. of Chemistry",
    location: "City of Manila, Philippines",
    period: "Jan 2023 - Aug 2024",
    description: [
      "Built a digital census serving over 1,000 residents in Barangay 675 Paco, replacing paper rosters.",
      "Formulated and prototyped eco-friendly scented candles by upcycling spent coffee grounds and husks, as a possible source of income for Cafe Amadeo Development Cooperative."
    ],
    skillsUsed: ["Data Governance", "Digital Transformation", "Green Chemistry", "Circular Economy", "Stakeholder Engagement"]
  },
  {
    id: "meralco-analytics",
    role: "Data Analytics Intern",
    organization: "Manila Electric Company (MERALCO)",
    department: "Meter Data Operations and Analytics",
    location: "Makati City, Philippines",
    period: "Jan 2020",
    description: [
      "Audited large-scale smart metering time-series datasets to map regional peak/off-peak energy consumption and detect anomalies.",
      "Assisted in technical field audits, smart meter calibration, and cross-verification between physical readings and digital grid management records."
    ],
    skillsUsed: ["Time-Series Analysis", "Data Cleaning", "Power Systems", "Anomaly Detection"]
  }
];

export const educationData: EducationItem[] = [
  {
    id: "dlsu-ms-ds",
    degree: "Master of Science in Data Science (MSDS)",
    institution: "De La Salle University - Manila",
    location: "City of Manila, Philippines",
    period: "Aug 2026 - Present",
    grade: "Enrolled",
    focusAreas: [
      "Advanced Machine Learning & Deep Learning",
      "High-Dimensional Statistical Inference",
      "Computational Omics"
    ]
  },
  {
    id: "dlsu-bs-biochem",
    degree: "Bachelor of Science in Biochemistry (Minor in Data Science)",
    institution: "De La Salle University - Manila",
    location: "City of Manila, Philippines",
    period: "Oct 2021 - Aug 2025",
    grade: "Magna Cum Laude (cGPA 3.7 / 4.0)",
    honors: "Outstanding Undergraduate Thesis Award | Star Scholarship Award | Dean's 1st Honors List",
    thesis: "Preparation and Evaluation of Bean-Derived Liprotide Nanocarriers to Enhance Curcumin Cytotoxicity Against HT-29 Colorectal Cancer Cells",
    focusAreas: [
      "Biochemistry, Analytical, & Physical Chemistry",
      "Drug Delivery & Nanoformulation",
      "Bioinformatics & Python for Scientific Computing",
      "Interdisciplinary Data Science Integration"
    ]
  }
];

export const trainingData: TrainingItem[] = [
  {
    id: "gci-world-2026",
    title: "Global Consumer Intelligence (GCI World 2026): Data Science and AI Course",
    institution: "Matsuo-Iwasawa Laboratory, The University of Tokyo",
    location: "Tokyo, Japan",
    period: "Sep 2026 - Dec 2026",
    summary: "Python data analysis, statistical modeling and machine learning, feature engineering, ensemble modeling and cross-validation for credit default prediction, and building a business case for telecom customer retention, from churn analysis to cost, break-even and trial planning."
  },
  {
    id: "sinica-proteomics-training",
    title: "Training on End-to-End Proteomics Workflow",
    institution: "Academia Sinica, Institute of Chemistry",
    location: "Taipei, Taiwan",
    period: "Jun 2026 - Aug 2026",
    summary: "Cell lysis to LC-MS/MS: protein extraction, digestion, IMAC phosphopeptide enrichment, Orbitrap operation, Proteome Discoverer, and proteomics data analysis in R."
  },
  {
    id: "ust-lcms-training",
    title: "LC-MS Data Analysis Training",
    institution: "University of Santo Tomas",
    location: "City of Manila, Philippines",
    period: "Nov 2025",
    summary: "LC-MS dereplication, method optimization, and GNPS classical molecular networking."
  },
  {
    id: "acs-author-lab",
    title: "ACS Author Lab",
    institution: "American Chemical Society",
    location: "Online (Washington D.C., United States)",
    period: "Aug 2025 - Sep 2025",
    summary: "Manuscript structure, scientific writing, journal selection, and responding to peer review."
  },
  {
    id: "iso-17025-training",
    title: "ISO/IEC 17025:2017 Laboratory Management System Awareness Training",
    institution: "AOAC Southeast Asia; XPRT Analytical Services Corporation",
    location: "Singapore; Makati City, Philippines",
    period: "Aug 2025",
    summary: "Awareness of the standard's general, structural, resource, process, and management system requirements, including impartiality and confidentiality, personnel competence, metrological traceability, method validation, measurement uncertainty, document and record control, risk-based thinking, nonconforming work and corrective action, and internal audits."
  },
  {
    id: "nus-ssi-2025",
    title: "NUS Science Summer Institute 2025",
    institution: "National University of Singapore",
    location: "Singapore",
    period: "Jul 2025",
    summary: "Green and sustainable chemistry, AI in chemical research, nanosynthesis, PXRD and SEM; oral presentation at the program symposium."
  },
  {
    id: "xprt-gdp-glp",
    title: "Training on Good Documentation and Laboratory Practices",
    institution: "XPRT Analytical Services Corporation",
    location: "Makati City, Philippines",
    period: "Jun 2025 - Aug 2025",
    summary: "OECD GLP principles, ALCOA+ documentation, SOP writing, and laboratory quality skills."
  }
];

export const membershipsData: MembershipItem[] = [
  { name: "Integrated Chemists of the Philippines", role: "Regular Member", period: "2025 - Present" },
  { name: "American Chemical Society", role: "Community Associate", period: "2024 - Present" },
  { name: "CBBC Symphony Orchestra", role: "Violino Primo", period: "2015 - 2026" },
  { name: "DLSU Alternative Learning System", role: "Volunteer Student-Teacher", period: "2025 - 2026" },
  { name: "AOAC International", role: "Student Member", period: "2025 - 2026" },
  { name: "AOAC Southeast Asia", role: "Student Member", period: "2025 - 2026" },
  { name: "DLSU College of Science Student Government", role: "Program Representative for Chemistry and Biochemistry", period: "2024 - 2025" },
  { name: "Lasallian Scholars Society", role: "Member and Academic Tutor", period: "2021 - 2025" },
  { name: "De La Salle University Chemistry Society", role: "Member", period: "2021 - 2025" },
  { name: "Philippine Association of Chemistry Students", role: "Two-time Captain, National Chemistry Competition", period: "2022 - 2025" },
  { name: "NSTP Literacy Training Service, Finance Committee", role: "Head", period: "2022 - 2023" },
  { name: "La Salle Green Hills Orchestra; Glee Club", role: "Violino Primo; Tenor", period: "2019 - 2021" }
];

export const skillCategories: SkillCategory[] = [
  {
    id: "analytical-instruments",
    title: "Analytical Instrumentation & Wet-Lab",
    skills: [
      { name: "Thermo Orbitrap Fusion Lumos Tribrid MS", context: "LC-MS/MS DDA & targeted proteomics" },
      { name: "Dionex UltiMate 3000 UHPLC", context: "Nano/micro-flow chromatographic separation" },
      { name: "Agilent HPLC / HPLC-DAD", context: "API potency assays, ICH method validation; curcumin encapsulation (thesis)" },
      { name: "ATR-FTIR (Shimadzu IRSpirit)", context: "Protein secondary structure (Amide I) analysis" },
      { name: "Differential Scanning Calorimetry (TA Instruments DSC 25)", context: "Thermal denaturation of protein complexes" },
      { name: "UV-Vis & Microplate Reader (FLUOstar Omega)", context: "Bradford assay, PrestoBlue cell viability" },
      { name: "Protein Extraction & Lyophilization", context: "Alkaline extraction, isoelectric precipitation, freeze drying" },
      { name: "Ni-NTA/Fe^3+^ IMAC Enrichment", context: "Phosphopeptide isolation" },
      { name: "StageTip C~18~ / SDB-XC Desalting", context: "Peptide clean-up for MS" },
      { name: "Mammalian Cell Culture", context: "HEK293, PC9, GL01 lines, aseptic protocols" },
      { name: "ELISA & TRIzol RNA Extraction", context: "Immune biomarker & nucleic acid quantification" },
      { name: "Powder XRD & SEM", context: "Nanomaterial characterization (NUS)" },
      { name: "ISO/IEC 17025:2017 & GLP/GDP", context: "Regulatory laboratory compliance & ALCOA+" }
    ]
  },
  {
    id: "computational-datascience",
    title: "Data Science, Machine Learning & Code",
    skills: [
      { name: "Python (NumPy, Pandas, SciPy)", context: "Data processing & analysis" },
      { name: "Scikit-Learn (basic PyTorch)", context: "Statistical machine learning & modeling" },
      { name: "R & RStudio (Bioconductor)", context: "PCA, Pearson correlation, KSEA, GO/KEGG" },
      { name: "Streamlit", context: "Scientific web apps & analytical pipelines" },
      { name: "TypeScript / JavaScript", context: "Web interfaces for scientific tools" },
      { name: "Plotly, Seaborn, & Matplotlib", context: "High-quality figures and visualization" },
      { name: "MATLAB & OriginPro", context: "Numerical modeling & curve fitting" }
    ]
  },
  {
    id: "bioinformatics-molecular",
    title: "Bioinformatics & In Silico Modeling",
    skills: [
      { name: "Thermo Proteome Discoverer", context: "Sequest HT, Percolator, IMP-ptmRS" },
      { name: "Skyline", context: "Targeted MRM-HR peak review and LC method comparison" },
      { name: "GNPS (Global Natural Products Social)", context: "MS/MS molecular networking & dereplication" },
      { name: "Cytoscape", context: "Metabolic interaction network analysis" },
      { name: "ProteoWizard (MSConvert)", context: "mzXML/mzML spectral conversion" },
      { name: "GROMACS & CHARMM-GUI", context: "Atomistic molecular dynamics trajectories" },
      { name: "PyMOL, Swiss-Model, & AutoDock", context: "Macromolecular modeling & docking" },
      { name: "UniProt & SwissDock", context: "Sequence and ligand binding prediction" }
    ]
  },
  {
    id: "scientific-communication",
    title: "Communication & Leadership",
    skills: [
      { name: "ACS Author Lab (IMRaD Publishing)", context: "Manuscript writing & peer review" },
      { name: "Grant Writing & Budgeting", context: "PITAHC project formulation" },
      { name: "National Chemistry Team Captain", context: "Two-time Captain, Philippine Assoc. of Chem Students" },
      { name: "Orchestral Violinist (Violino Primo)", context: "CBBC Symphony Orchestra" },
      { name: "Languages: English & Filipino", context: "Fluent / Bilingual professional proficiency" },
      { name: "Languages: French & Japanese", context: "French: B1 reading, A2 otherwise. Japanese: A2 reading, A1 otherwise" }
    ]
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: "dlsu-cif-protein",
    title: "Mastering and Troubleshooting Protein Detection and Analysis",
    issuer: "De La Salle University Central Instrumentation Facility",
    date: "Oct 2026",
    category: "Laboratory Standards"
  },
  {
    id: "r-programming-jhu",
    title: "R Programming",
    issuer: "The Johns Hopkins University",
    date: "Jul 2026",
    category: "Data Science & Coding"
  },
  {
    id: "genome-sequence-sanger",
    title: "Genome Sequence Analysis - Asia",
    issuer: "Wellcome Sanger Institute Scientific Training and Events (United Kingdom)",
    date: "May 2026",
    category: "Bioinformatics & Omics"
  },
  {
    id: "bioinformatics-biologists-sanger",
    title: "Bioinformatics for Biologists: Analysing and Interpreting Genomics Datasets",
    issuer: "Wellcome Sanger Institute Scientific Training and Events (United Kingdom)",
    date: "Mar 2026",
    category: "Bioinformatics & Omics"
  },
  {
    id: "single-cell-upm",
    title: "Single-Cell RNA-seq Bioinformatics Analysis in R",
    issuer: "University of the Philippines Manila",
    date: "Mar 2026",
    category: "Bioinformatics & Omics"
  },
  {
    id: "lc-ms-pfas-pgc",
    title: "LC-MS Metabolomics Workshop: Techniques & Tools for PFAS Biosurveillance",
    issuer: "Philippine Genome Center",
    date: "Nov 2025",
    category: "Bioinformatics & Omics"
  },
  {
    id: "chemist-licensure",
    title: "Chemist Licensure (Registered Chemist - RCh)",
    issuer: "Professional Regulation Commission, Republic of the Philippines",
    date: "Oct 2025",
    category: "Licensure"
  },
  {
    id: "game-theory-stanford",
    title: "Game Theory",
    issuer: "Stanford University",
    date: "Sep 2025",
    category: "Data Science & Coding"
  },
  {
    id: "iso-17025",
    title: "ISO/IEC 17025:2017 Laboratory Management System Awareness",
    issuer: "AOAC Southeast Asia & XPRT Analytical Services",
    date: "Aug 2025",
    category: "Laboratory Standards"
  },
  {
    id: "nus-oral-presentation",
    title: "Oral Presentation of Study",
    issuer: "National University of Singapore",
    date: "Jul 2025",
    category: "Professional Development"
  },
  {
    id: "method-validation-chromatography",
    title: "Method Validation of Analytical Chromatography",
    issuer: "XPRT Analytical Services Corporation",
    date: "Jun 2025",
    category: "Laboratory Standards"
  },
  {
    id: "python-kmutt",
    title: "Fundamental Business Data Visualization with Python Coding",
    issuer: "King Mongkut’s University of Technology Thonburi",
    date: "Jun 2025",
    category: "Data Science & Coding"
  },
  {
    id: "us-state-personal-growth",
    title: "Strategies for Personal Growth and Development",
    issuer: "U.S. Department of State",
    date: "Jun 2025",
    category: "Professional Development"
  },
  {
    id: "dlsu-problem-solving",
    title: "Problem Solving Skills",
    issuer: "De La Salle University Office of Counseling and Career Services",
    date: "Nov 2022",
    category: "Professional Development"
  },
  {
    id: "yale-financial-markets",
    title: "Financial Markets",
    issuer: "Yale University",
    date: "Dec 2021",
    category: "Professional Development"
  },
  {
    id: "creative-web-design-tesda",
    title: "Creative Web Design",
    issuer: "TESDA / MFI Polytechnic Institute",
    date: "Nov 2021",
    category: "Data Science & Coding"
  },
  {
    id: "cisco-it-essentials",
    title: "IT Essentials",
    issuer: "Cisco Networking Academy; MFI Polytechnic Institute Inc.",
    date: "Jun 2019",
    category: "Data Science & Coding"
  }
];

export const awardsData: AwardItem[] = [
  {
    id: "dost-excellence",
    title: "DOST Excellence Award",
    institution: "Philippine Department of Science and Technology",
    date: "Sep 2025"
  },
  {
    id: "magna-cum-laude",
    title: "Magna Cum Laude (cGPA 3.7 / 4.0)",
    institution: "De La Salle University - Manila",
    date: "Aug 2025",
    description: "B.S. Biochemistry, Minor in Data Science (198 Philippine Credit Units)."
  },
  {
    id: "outstanding-thesis",
    title: "Outstanding Undergraduate Thesis Award",
    institution: "De La Salle University - Manila",
    date: "Aug 2025",
    description: "For the thesis on bean-derived liprotide nanocarriers to enhance curcumin cytotoxicity against HT-29 colorectal cancer cells."
  },
  {
    id: "deans-list",
    title: "Dean's 1st Honors List Qualifier",
    institution: "De La Salle University - Manila",
    date: "Aug 2025"
  },
  {
    id: "health-hack-1st",
    title: "1st Place - Health Hack Hackathon",
    institution: "ASES Manila & AstraZeneca",
    date: "May 2025"
  },
  {
    id: "nus-ssi-study-award",
    title: "SSI Far East Organization Study Award",
    institution: "National University of Singapore",
    date: "Mar 2025",
    description: "Awarded for outstanding academic status, NUS Science Summer Institute 2025."
  },
  {
    id: "dlsu-literature-essay",
    title: "3rd Place, Essay Category (36th DLSU Annual Awards for Literature)",
    institution: "De La Salle University - Manila",
    date: "Mar 2022"
  },
  {
    id: "dost-merit-scholar",
    title: "DOST Merit Scholarship Award",
    institution: "Philippine Department of Science and Technology",
    date: "Sep 2021",
  },
  {
    id: "dlsu-star-scholar",
    title: "DLSU Star Scholarship Award",
    institution: "De La Salle University - Manila",
    date: "Jun 2021"
  },
  {
    id: "lsgh-highest-honors",
    title: "With Highest Honors",
    institution: "La Salle Green Hills",
    date: "Jun 2021"
  }
];
