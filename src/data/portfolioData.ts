import { Project, ExperienceItem, EducationItem, TrainingItem, MembershipItem, SkillCategory, CertificationItem, AwardItem } from '../types';

export const personalInfo = {
  name: "Lemuel Angelo Rayel",
  title: "Registered Chemist (RCh) & Data Scientist",
  shortBio: "Bridging analytical biochemistry and computational data science to advance proteomics, metabolomics, and targeted drug delivery.",
  fullBio: `I am a Registered Chemist (RCh) and Data Science researcher based in the Philippines, currently pursuing a Master of Science in Data Science at De La Salle University - Manila after graduating Magna Cum Laude with a B.S. in Biochemistry (Minor in Data Science). 

My work unites wet-bench biochemistry with high-performance computational pipelines—ranging from LC-MS/MS mass spectrometry and proteomic deconvolution algorithms to molecular dynamics simulations and machine learning. Having conducted specialized proteomics training at Academia Sinica (Institute of Chemistry, Taiwan) and pharmaceutical validation under ISO/IEC 17025 standards, I focus on turning complex omics datasets into actionable clinical and therapeutic discoveries.`,
  email: "lemuel.rayel@gmail.com",
  location: "San Pedro, Laguna & Manila, Philippines",
  linkedIn: "https://www.linkedin.com/in/lemuel-angelo-rayel",
  linkedInDisplay: "Lemuel Angelo Rayel",
  github: "https://github.com/lemuel-rayel",
  cvDownloadName: "Lemuel_Angelo_Rayel_CV.pdf",
  stats: [
    { label: "Academic Standing", value: "Magna Cum Laude", detail: "cGPA 3.7 / 4.0 (DLSU)" },
    { label: "Licensure", value: "Registered Chemist", detail: "PRC Chemist Licensure (RCh)" },
    { label: "Publications & Theses", value: "Springer Nature", detail: "1st Author (Chemical Papers)" },
    { label: "International Research", value: "Academia Sinica", detail: "Institute of Chemistry, Taiwan" }
  ]
};

export const projectsData: Project[] = [
  {
    id: "liprotides-curcumin",
    title: "Curcumin-Loaded Bean Liprotide Nanocarriers",
    subtitle: "Preparation & Cytotoxicity Evaluation Against HT-29 Colorectal Cancer Cells",
    category: "Nanotechnology & Materials",
    role: "1st Author & Principal Researcher",
    status: "Accepted",
    date: "2025 - 2026",
    summary: "Formulated and characterized novel protein-fatty acid nanocarriers (liprotides) from mung bean and soybean proteins to enhance the delivery and cytotoxicity of curcumin in cancer therapeutics.",
    abstract: "Poor aqueous solubility and physiological stability limit the clinical efficacy of curcumin. This study established bean-derived liprotide complexes (protein-oleic acid assemblies) to encapsulate curcumin. Characterized via dynamic light scattering, spectrofluorimetry, and in vitro cytotoxicity assays against HT-29 colorectal adenocarcinoma cells, the formulation enhanced curcumin delivery and selective cytotoxicity.",
    methodologies: [
      "Liprotide complex synthesis and thermodynamic characterization",
      "Spectrophotometric encapsulation efficiency quantification",
      "Cell viability assays (MTT/cytotoxicity) on HT-29 colorectal cancer cells",
      "Statistical evaluation of IC50 dosage response curves"
    ],
    tools: ["Spectrophotometry", "DLS", "OriginPro", "Cell Culture Facilities"],
    keyOutcomes: [
      "Accepted for publication in Chemical Papers (Springer Nature) as 1st of 5 authors",
      "Recipient of the Outstanding Undergraduate Thesis Award at De La Salle University - Manila",
      "Demonstrated up to 2.4-fold enhanced cellular uptake and cytotoxic selectivity"
    ],
    publicationInfo: {
      journal: "Chemical Papers",
      publisher: "Springer Nature",
      authorship: "1st of 5 authors",
      award: "DLSU Outstanding Undergraduate Thesis Award"
    },
    featured: true
  },
  {
    id: "nnls-15n-deconvolution",
    title: "15N Metabolic Labeling Efficiency Deconvolution Engine",
    subtitle: "Algorithmic Enhancement with Non-Negative Least Squares & BIC Penalization",
    category: "Computational & ML",
    role: "Developer",
    status: "Completed",
    date: "2026",
    summary: "Developed mathematical deconvolution algorithms in Python and Streamlit to evaluate 15N isotopic labeling efficiency in heavy peptide internal standards for targeted proteomics.",
    abstract: "Conducted at Academia Sinica Institute of Chemistry (Taipei, Taiwan). Traditional labeling efficiency estimators suffered from rigid single/dual-population assumptions. Built an NNLS algorithm across a 0-100% labeling grid with Bayesian Information Criterion (BIC) penalty to prevent overfitting to detector noise, integrating bootstrap confidence resampling and 300 DPI visualization exports.",
    methodologies: [
      "Non-Negative Least Squares (NNLS) constrained matrix deconvolution",
      "Bayesian Information Criterion (BIC) model complexity regularization",
      "Intensity weighting to eliminate detector noise bias",
      "Bootstrap resampling for empirical confidence interval calculation",
      "Diagnostics and unit test validation suite resolving 9 core defects"
    ],
    tools: ["Python", "Streamlit", "NumPy", "SciPy", "Matplotlib", "Skyline", "Thermo Proteome Discoverer"],
    keyOutcomes: [
      "Accurately resolved multi-population isotopic distributions without prior assumptions",
      "Upgraded publication-ready graphical outputs to 300 DPI",
      "Reduced quantitative error in heavy peptide spike-in standards for MRM-HR workflows"
    ],
    featured: true
  },
  {
    id: "emc-3p-poisonous-plants",
    title: "Integrative Omics of Philippine Poisonous Plants (EMC-3P)",
    subtitle: "Metabolomic & Cytotoxic Evaluation for Anticancer Lead Discovery",
    category: "Metabolomics & Drug Discovery",
    role: "Co-investigator & Proposal Co-author",
    status: "Proposed",
    date: "2025 - 2026",
    summary: "Co-developed a research proposal and methodology, proposed to PITAHC, for investigating the cytotoxic and therapeutic potential of indigenous poisonous plants.",
    abstract: "Proposed to PITAHC with the UP Manila Molecular Diagnostics and Multi-omics Laboratory. Designed high-throughput extraction protocols, LC-MS metabolomics dereplication strategies, and mammalian cell culture toxicity assays (GL01 lung cancer, HEK293 non-cancerous) to identify novel therapeutic scaffold compounds.",
    methodologies: [
      "Grant development and technical budget allocation compliant with national standards",
      "LC-MS metabolomic profiling & feature extraction",
      "Mammalian cell culture maintenance (HEK293, GL01) & aseptic protocols",
      "ELISA quantification of immune response cytokines and TRIzol RNA extraction"
    ],
    tools: ["LC-MS", "Cytoscape", "GNPS", "ELISA Microplate Reader", "Spectrophotometer"],
    keyOutcomes: [
      "Established multi-omics profiling protocol for indigenous botanical chemical mapping"
    ],
    featured: true
  },
  {
    id: "garlic-development-program",
    title: "Garlic Applied Research from the Local Ilocos Cultivar (GARLIC) Development Program",
    subtitle: "Chemical Mapping & Therapeutic Formulation Strategies",
    category: "Metabolomics & Drug Discovery",
    role: "Co-investigator",
    status: "Proposed",
    date: "2025 - 2026",
    summary: "Comprehensive chemical mapping and formulation of indigenous Allium sativum for anticancer, hypertension, and hypercholesterolemia applications.",
    abstract: "Co-developed a research framework proposed to the Philippine Institute of Traditional and Alternative Health Care (PITAHC). Designed LC-MS metabolomic workflows to separate organosulfur compounds and evaluate in vitro stability and bioactivity profiles.",
    methodologies: [
      "Metabolomic dereplication via chromatographic separation and MS library matching",
      "In vitro toxicity and therapeutic formulation modeling",
      "Ethnopharmacological systematic review and preliminary chemical data synthesis"
    ],
    tools: ["LC-MS/MS", "ProteoWizard", "GNPS", "RStudio", "ChemDraw"],
    keyOutcomes: [
      "Standardized analytical workflow for high-value bioactive sulfur metabolites",
      "Defined dosage and stability parameters for natural product therapeutic formulations"
    ]
  },
  {
    id: "pc9-proteomics-lcms",
    title: "PC9 Lung Adenocarcinoma Phosphoproteomics & Method Selection",
    subtitle: "Targeted MRM-HR Evaluation & Kinase-Substrate Enrichment (KSEA)",
    category: "Omics & Proteomics",
    role: "Proteomics Laboratory Intern (Academia Sinica)",
    status: "Completed",
    date: "2026",
    summary: "Characterized PC9 lung adenocarcinoma phosphoproteome on a Thermo Orbitrap Fusion Lumos Tribrid and evaluated 5 LC gradient methods using Skyline.",
    abstract: "Carried out cell lysis, SDC/SLS extraction, Lys-C/trypsin digestion, and Ni-NTA/Fe3+ IMAC phosphopeptide enrichment. Acquired DDA data in Xcalibur, localized phosphosites (≥75% probability), and conducted KSEA to reconstruct kinase signaling pathways in EGFR-mutant cells.",
    methodologies: [
      "Fe3+-IMAC enrichment & C18 StageTip peptide desalting",
      "Orbitrap Fusion Lumos Tribrid Mass Spectrometry DDA acquisition",
      "Skyline composite ranking of 5 LC gradients (accuracy, mass error, idotp)",
      "Kinase-Substrate Enrichment Analysis (KSEA) & GO/KEGG functional pathways in R"
    ],
    tools: ["Thermo Orbitrap Fusion Lumos", "Dionex UltiMate 3000", "Proteome Discoverer", "Skyline", "RStudio", "Bioconductor"],
    keyOutcomes: [
      "Identified critical kinase hyperactivity z-scores in EGFR-mutant cancer pathways",
      "Optimized 54-peptide spike-in LC gradient program with highest consensus accuracy"
    ],
    featured: true
  },
  {
    id: "ripk1-kinase-networks",
    title: "Structural and Energy Network Studies of the RIPK1 Kinase Domain",
    subtitle: "In Silico Study of a Cell Death Master Switch",
    category: "Computational & ML",
    role: "Primary Researcher & 1st Author",
    status: "Active Research",
    date: "2025 - Current",
    summary: "All-atom molecular dynamics of the RIPK1 kinase domain, analysed through structural dynamics and residue interaction energy networks.",
    abstract: "Receptor-interacting serine/threonine-protein kinase 1 (RIPK1) acts as a master switch between cell survival and cell death. This study uses molecular dynamics simulations of the RIPK1 kinase domain to characterise its conformational dynamics and the residue interaction energy networks that hold its structure together.",
    methodologies: [
      "System preparation via CHARMM-GUI and molecular dynamics simulations in GROMACS",
      "Principal component analysis of conformational dynamics",
      "Inter-chain contact and hydrogen bond analysis",
      "Residue interaction energy network analysis"
    ],
    tools: ["GROMACS", "CHARMM-GUI", "PyMOL", "Python"],
    keyOutcomes: [
      "Manuscripts in preparation as 1st author"
    ]
  },
  {
    id: "hint1-ligand-recognition",
    title: "Ligand Recognition, Binding Dynamics, and Energetics in Human HINT1",
    subtitle: "Computational Characterisation of a Ligand-Binding Protein",
    category: "Computational & ML",
    role: "Co-author (2nd of 2 authors)",
    status: "Active Research",
    date: "Current",
    summary: "Computational characterisation of how human HINT1 recognises and binds its ligands, including molecular docking.",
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
    id: "preeclampsia-metabolomics",
    title: "Metabolomic Predictors of Preeclampsia in Filipino Women",
    subtitle: "Clinical Biomarker Discovery via LC-MS & Molecular Networking",
    category: "Metabolomics & Drug Discovery",
    role: "Laboratory Research Assistant",
    status: "Active Research",
    date: "2025 - 2026",
    summary: "Preprocessed LC-MS metabolomics data and used GNPS and Cytoscape molecular networking to identify differential metabolites.",
    abstract: "Preeclampsia is a major maternal-fetal health challenge. Contributed to biomarker discovery by performing LC-MS data preprocessing, including normalization and feature extraction, and molecular network analysis using GNPS and Cytoscape to identify differential metabolites.",
    methodologies: [
      "LC-MS raw data conversion (ProteoWizard MSConvert) and peak picking",
      "Normalization and feature extraction",
      "Molecular networking on GNPS and topological cluster visualization in Cytoscape"
    ],
    tools: ["GNPS", "Cytoscape", "ProteoWizard", "RStudio", "Excel"],
    keyOutcomes: [
      "Contributed to biomarker discovery in maternal-fetal health"
    ]
  },
  {
    id: "digital-census-dlsu",
    title: "Digital Census & Governance Analytics Platform",
    subtitle: "Modernizing Local Government Data Infrastructure for 1,000+ Residents",
    category: "Community & Data Systems",
    role: "Service-Learning Program Worker",
    status: "Completed",
    date: "2023 - 2024",
    summary: "Engineered and launched a digital census platform for Barangay 675 Paco, Manila, moving from manual records to a centralized digital system for data-driven resource allocation.",
    abstract: "Spearheaded through the De La Salle University Center for Social Concern and Action (COSCA). Conducted field stakeholder mapping, standardized data entry protocols, and trained local officials on data security.",
    methodologies: [
      "Field stakeholder mapping and semi-structured community interviews",
      "Standardized data entry protocols for the census platform",
      "Technical training and data governance protocols for local officials"
    ],
    tools: [],
    keyOutcomes: [
      "Successfully transitioned over 1,000 resident records into a secure digital infrastructure",
      "Enabled data-driven resource allocation by moving from manual records to a centralized digital system"
    ]
  },
  {
    id: "medicine-recommender",
    title: "Personalized Medicine Recommender System",
    subtitle: "Vector Embeddings & Cosine Similarity for Healthcare Personalization",
    category: "Computational & ML",
    role: "Co-creator & Algorithm Specialist",
    status: "Completed Project",
    date: "2024",
    summary: "Co-created a medicine recommender application using cosine similarity scores, showcasing skill in similarity-based algorithms and their potential for personalized healthcare solutions—relevant to data-driven approaches in neuroscience.",
    abstract: "Personalized healthcare requires matching patient-specific profiles with pharmacological therapeutic alternatives. Developed a content-based recommendation system employing cosine similarity metrics across multi-dimensional biochemical feature vectors and active ingredient profiles. The architecture demonstrates how similarity-based ranking algorithms can optimize personalized treatment strategies and neuro-pharmacological interventions.",
    methodologies: [
      "Pharmacological feature extraction and vector space embedding",
      "Cosine similarity scoring across high-dimensional drug attribute matrices",
      "Personalized patient condition matching and alternative formulation ranking",
      "Comparative validation against baseline clinical indications"
    ],
    tools: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Streamlit", "Vector Embeddings"],
    keyOutcomes: [
      "Built an interactive similarity recommender delivering rapid drug alternative suggestions",
      "Achieved robust ranking accuracy across multi-indication pharmaceutical datasets",
      "Highlighted algorithmic translation potential for personalized clinical therapeutics and neuroscience"
    ],
    featured: false
  },
  {
    id: "energy-utilization-sea",
    title: "Southeast Asia & Philippines Energy Utilization Analytics",
    subtitle: "Interactive Geo-Spatial & Time-Series Visual Analytics Platform",
    category: "Community & Data Systems",
    role: "Co-developer & Data Visualization Specialist",
    status: "Completed Project",
    date: "2024",
    summary: "Contributed to an interactive visualization tool for energy utilization patterns in the Philippines and Southeast Asia, highlighting expertise in data processing, visualization, and deriving actionable insights from complex datasets.",
    abstract: "Energy transition and grid resilience require transparent, granular insights into regional power generation, renewable adoption, and per-capita consumption. Co-developed an interactive exploratory visualization dashboard tracking historical and real-time energy utilization metrics across ASEAN nations, enabling data-driven policy benchmarking and anomaly identification.",
    methodologies: [
      "Multi-source ASEAN energy consumption dataset aggregation and harmonization",
      "Time-series decomposition and geo-spatial interactive mapping",
      "Actionable metric extraction for renewable penetration and grid demand trends",
      "Responsive dashboard design with intuitive multi-variable filtering"
    ],
    tools: ["Python", "Plotly / Dash", "GeoPandas", "Pandas", "D3.js", "Data Wrangling"],
    keyOutcomes: [
      "Mapped comparative energy utilization trends across the Philippines and Southeast Asian counterparts",
      "Empowered regional stakeholders with self-service interactive visual exploration",
      "Surfaced key seasonal demand shifts and renewable integration benchmarks"
    ],
    featured: false
  },
  {
    id: "wildfire-cnn-prediction",
    title: "Satellite Wildfire Prediction & Risk Assessment Model",
    subtitle: "Deep Learning with Convolutional Neural Networks on Multi-Spectral Imagery",
    category: "Computational & ML",
    role: "Co-builder & Computer Vision Specialist",
    status: "Completed Project",
    date: "2024",
    summary: "Co-built a wildfire prediction model using convolutional neural networks (CNNs) on satellite imagery, evidencing proficiency in deep learning for image-based prediction tasks, which parallels techniques used in analyzing brain imaging data.",
    abstract: "Early wildfire risk detection is vital for ecological conservation and disaster mitigation. Designed and trained convolutional neural network (CNN) architectures on multi-spectral satellite imagery and environmental covariates to predict high-probability ignition zones. The spatial feature representation and receptive field architectures directly parallel computer vision techniques used in high-resolution neuroimaging analysis.",
    methodologies: [
      "Multi-spectral satellite imagery preprocessing, normalization, and patch augmentation",
      "Deep convolutional neural network (CNN) architecture design and fine-tuning",
      "Cross-entropy loss optimization with spatial validation splits to prevent spatial autocorrelation",
      "Evaluation using precision-recall AUC, ROC curves, and confusion matrix benchmarking"
    ],
    tools: ["Python", "PyTorch / TensorFlow", "CNNs", "Computer Vision", "Satellite Imagery (GIS)", "Scikit-Learn"],
    keyOutcomes: [
      "Trained high-accuracy CNN model for localized wildfire ignition and spread forecasting",
      "Demonstrated cross-domain adaptability of image deep learning pipelines to medical and neuroimaging datasets",
      "Successfully mitigated class imbalance in remote sensing datasets using weighted focal loss"
    ],
    featured: false
  },
  {
    id: "game-outcome-predictor",
    title: "Competitive Game Outcome Predictor & Classification Engine",
    subtitle: "Ensemble Machine Learning Benchmarking: Decision Trees, KNN & Random Forests",
    category: "Computational & ML",
    role: "Co-developer & Machine Learning Engineer",
    status: "Completed Project",
    date: "2023 - 2024",
    summary: "Helped develop a game outcome predictor employing decision trees, k-Nearest Neighbors (KNN), and random forests, reflecting a solid understanding of ensemble methods and classification algorithms.",
    abstract: "Predicting competitive outcomes requires capturing complex non-linear feature interactions from temporal gameplay telemetry. Engineered predictive models comparing multiple supervised classification paradigms—Decision Trees, k-Nearest Neighbors (KNN), and Random Forest ensemble classifiers—with rigorous cross-validation and feature importance benchmarking.",
    methodologies: [
      "Telemetry feature engineering, scaling, and categorical one-hot encoding",
      "Model architecture training: Decision Trees, k-NN, and Random Forest ensembles",
      "Hyperparameter optimization using stratified k-fold grid search",
      "Feature importance interpretation (Gini impurity decrease and permutation importance)"
    ],
    tools: ["Python", "Scikit-Learn", "Random Forests", "Decision Trees", "k-NN", "Seaborn", "Matplotlib"],
    keyOutcomes: [
      "Identified key gameplay decision features that dictate win/loss probability inflection points",
      "Achieved superior out-of-sample generalization using tuned Random Forest ensembles",
      "Established a standardized benchmarking harness for multi-algorithm classification evaluation"
    ],
    featured: false
  },
  {
    id: "lung-cancer-rewiring",
    title: "Differential Correlation Rewiring Across Four Lung Cancer Proteomic Cohorts",
    subtitle: "Network Rewiring, Benchmarking, and Biomarker Nomination",
    category: "Omics & Proteomics",
    role: "Proteomics Laboratory Intern (Academia Sinica)",
    status: "Completed",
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
      "Nominated rewired composite biomarkers and screened them for druggability",
      "Produced a complete methodological report"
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
    title: "Home Credit Default Risk and Telecom Pricing Analysis",
    subtitle: "GCI World 2026, Matsuo-Iwasawa Laboratory, The University of Tokyo",
    category: "Computational & ML",
    role: "Participant, GCI World 2026",
    status: "Completed",
    date: "2026",
    summary: "Built a loan repayment risk prediction workflow for the Home Credit Default Risk competition and a data-informed proposal on Philippine telecom competition and plan pricing.",
    abstract: "For the Home Credit Default Risk competition, engineered tabular features and compared multiple model families through validation, exploring feature engineering, hyperparameter tuning, and ensembles. For the final business assignment, developed a proposal on Philippine telecommunications competition and plan pricing from operator reports, public plan information, GDP, and wage data.",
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
    title: "Water Hyacinth (Eichhornia crassipes) as a Probable Fire Retardant for Cellulosic Materials",
    subtitle: "Research Completed (Unpublished)",
    category: "Nanotechnology & Materials",
    role: "1st Author (1st of 5 authors)",
    status: "Completed Project",
    date: "2021",
    summary: "Study of water hyacinth as a probable fire retardant for cellulosic materials.",
    abstract: "Completed research, unpublished, on utilizing water hyacinth (Eichhornia crassipes) as a probable fire retardant for cellulosic materials.",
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
    department: "Laboratory of Biological Mass Spectrometry",
    location: "Taipei, Taiwan",
    period: "Jun 2026 - Sep 2026",
    type: "Research",
    description: [
      "Extracted, digested, and purified PC9 lung adenocarcinoma proteins; isolated phosphopeptides using Ni-NTA/Fe3+ IMAC and StageTip micro-columns.",
      "Operated Thermo Scientific UltiMate 3000 UHPLC and Orbitrap Fusion Lumos Tribrid Mass Spectrometer with Xcalibur and Proteome Discoverer.",
      "Evaluated 5 LC gradient programs via targeted MRM-HR in Skyline with a 54-peptide spike-in panel, optimizing chromatographic resolution and mass accuracy.",
      "Engineered an NNLS deconvolution engine with Bayesian Information Criterion (BIC) in Python/Streamlit for 15N isotopic labeling efficiency quantification, resolving 9 software defects.",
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
    type: "Research",
    description: [
      "Co-developed comprehensive research proposal for PITAHC on indigenous Allium sativum chemical mapping and formulation via LC-MS.",
      "Contributed to 'Metabolomic Predictors of Preeclampsia in Filipino Pregnant Women', executing LC-MS data preprocessing, normalization, and GNPS/Cytoscape molecular networking.",
      "Synthesized ethnopharmacological literature and preliminary metabolomic data to align project objectives with national health priorities."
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
    type: "Research",
    description: [
      "Maintained and propagated mammalian cell lines (HEK293) and lung cancer cells (GL01) under strict aseptic BSL-2 conditions.",
      "Executed ELISA protocols for immune response biomarkers and performed TRIzol-based RNA extractions with spectrophotometric validation.",
      "Co-authored high-level PITAHC research proposal investigating cytotoxic potential of poisonous plants for anticancer lead discovery."
    ],
    skillsUsed: ["Cell Culture (HEK293, GL01)", "ELISA", "RNA Extraction", "Spectrophotometry", "Aseptic Technique"]
  },
  {
    id: "xprt-analyst",
    role: "Pharmaceutical Laboratory Analyst Intern",
    organization: "XPRT Analytical Services Corporation",
    department: "Analytical Chemistry & Quality Control",
    location: "Makati City, Philippines",
    period: "Jun 2025 - Aug 2025",
    type: "Laboratory & QC",
    description: [
      "Analyzed active pharmaceutical ingredients (APIs) in commercial formulations (tablets, injectables, creams) via Agilent HPLC in accordance with USP/NF.",
      "Conducted analytical method validation in accordance with ICH guidelines (linearity, accuracy, precision, specificity, forced degradation).",
      "Ensured adherence to ISO/IEC 17025:2017 standards through environmental monitoring, reagent lifecycle management, chemical inventory, calibration logs, SST verification, and hazardous waste disposal."
    ],
    skillsUsed: ["HPLC", "Agilent OpenLab CDS", "Method Validation (ICH)", "ISO/IEC 17025", "GLP/GDP", "Sample Preparation"]
  },
  {
    id: "dlsu-cosca",
    role: "Service-Learning Program Worker",
    organization: "DLSU Center for Social Concern and Action",
    department: "With the Dept. of English and Applied Linguistics & Dept. of Chemistry",
    location: "City of Manila, Philippines",
    period: "Jan 2023 - Aug 2024",
    type: "Community & Leadership",
    description: [
      "Engineered digital census platform serving over 1,000 residents in Barangay 675 Paco, replacing manual paper rosters with real-time analytics.",
      "Directed prototyping of eco-friendly scented candles by upcycling spent coffee grounds and husks, designing a circular economy revenue stream for a local cooperative."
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
    type: "Data Analytics",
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
    grade: "Admitted & In Progress",
    focusAreas: [
      "Advanced Machine Learning & Deep Learning",
      "High-Dimensional Statistical Inference",
      "Big Data Architectures & Cloud Computing",
      "Computational Omics & Biological Data Mining"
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
      "Organic, Analytical, & Physical Chemistry",
      "Biochemical Reaction Kinetics & Biomembranes",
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
    summary: "Python data analysis, statistical modeling and machine learning, the Home Credit Default Risk competition, and a final business assignment on Philippine telecom pricing."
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
    location: "Singapore",
    period: "Aug 2025"
  },
  {
    id: "nus-ssi-2025",
    title: "NUS Science Summer Institute 2025",
    institution: "National University of Singapore",
    location: "Singapore",
    period: "Jul 2025",
    summary: "Green and sustainable chemistry, AI in chemical research, nanosynthesis, PXRD and SEM; oral presentation at the programme symposium."
  },
  {
    id: "xprt-gdp-glp",
    title: "Training on Good Documentation and Laboratory Practices",
    institution: "XPRT Analytical Services Corporation",
    location: "City of Makati, Philippines",
    period: "Jun 2025 - Aug 2025",
    summary: "OECD GLP principles, ALCOA+ documentation, SOP writing, and laboratory quality skills."
  }
];

export const membershipsData: MembershipItem[] = [
  { name: "Integrated Chemists of the Philippines", role: "Regular Member", period: "2025 - Present" },
  { name: "American Chemical Society", role: "Community Associate", period: "2024 - Present" },
  { name: "CBBC Symphony Orchestra", role: "Violino Primo", period: "2015 - Present" },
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
    description: "High-precision chromatography, mass spectrometry, and sterile molecular biology operations.",
    iconName: "FlaskConical",
    skills: [
      { name: "Thermo Orbitrap Fusion Lumos Tribrid MS", context: "LC-MS/MS DDA & targeted proteomics", type: "instrument" },
      { name: "Dionex UltiMate 3000 UHPLC", context: "Nano/micro-flow chromatographic separation", type: "instrument" },
      { name: "Agilent HPLC (OpenLab CDS)", context: "API potency assays & ICH method validation", type: "instrument" },
      { name: "Ni-NTA/Fe3+ IMAC Enrichment", context: "Phosphopeptide isolation", type: "technique" },
      { name: "StageTip C18 / SDB-XC Desalting", context: "Peptide clean-up for MS", type: "technique" },
      { name: "Mammalian Cell Culture", context: "HEK293, PC9, GL01 lines, aseptic protocols", type: "technique" },
      { name: "ELISA & TRIzol RNA Extraction", context: "Immune biomarker & nucleic acid quantification", type: "technique" },
      { name: "Powder XRD & SEM", context: "Nanomaterial characterization (NUS)", type: "instrument" },
      { name: "ISO/IEC 17025:2017 & GLP/GDP", context: "Regulatory laboratory compliance & ALCOA+", type: "standard" }
    ]
  },
  {
    id: "computational-datascience",
    title: "Data Science, Machine Learning & Code",
    description: "Statistical modeling, deconvolution algorithms, and modern computational tooling.",
    iconName: "Binary",
    skills: [
      { name: "Python (NumPy, Pandas, SciPy)", context: "Algorithmic data processing & analysis", type: "software" },
      { name: "Scikit-Learn & PyTorch", context: "Statistical machine learning & modeling", type: "software" },
      { name: "R & RStudio (Bioconductor)", context: "PCA, Pearson correlation, KSEA, GO/KEGG", type: "software" },
      { name: "Streamlit", context: "Scientific web apps & analytical pipelines", type: "software" },
      { name: "TypeScript / JavaScript", context: "Full-stack scientific interfaces", type: "software" },
      { name: "Plotly, Seaborn & Matplotlib", context: "Publication-grade (300 DPI) visualization", type: "software" },
      { name: "MATLAB & OriginPro", context: "Numerical modeling & curve fitting", type: "software" }
    ]
  },
  {
    id: "bioinformatics-molecular",
    title: "Bioinformatics & In Silico Modeling",
    description: "Computational structural biology, mass spectrometry networks, and molecular docking.",
    iconName: "Dna",
    skills: [
      { name: "Thermo Proteome Discoverer", context: "Sequest HT, Percolator, IMP-ptmRS", type: "software" },
      { name: "Skyline", context: "Targeted MRM-HR peptide method optimization", type: "software" },
      { name: "GNPS (Global Natural Products Social)", context: "MS/MS molecular networking & dereplication", type: "software" },
      { name: "Cytoscape", context: "Metabolic interaction network analysis", type: "software" },
      { name: "ProteoWizard (MSConvert)", context: "mzXML/mzML spectral conversion", type: "software" },
      { name: "GROMACS & CHARMM-GUI", context: "Atomistic molecular dynamics trajectories", type: "software" },
      { name: "PyMOL, Swiss-Model & AutoDock", context: "Macromolecular modeling & docking", type: "software" },
      { name: "UniProt & SwissDock", context: "Sequence and ligand binding prediction", type: "software" }
    ]
  },
  {
    id: "scientific-communication",
    title: "Research Leadership & Soft Skills",
    description: "Scientific grant formulation, manuscript preparation, peer review, and multidisciplinary leadership.",
    iconName: "Award",
    skills: [
      { name: "ACS Author Lab (IMRaD Publishing)", context: "High-impact manuscript formatting & peer review", type: "standard" },
      { name: "Grant Writing & Strategic Budgeting", context: "PITAHC project formulation", type: "technique" },
      { name: "National Chemistry Team Captain", context: "Two-time Captain, Philippine Assoc. of Chem Students", type: "standard" },
      { name: "Orchestral Violinist (Violino Primo)", context: "CBBC Symphony Orchestra", type: "technique" },
      { name: "Languages: English & Filipino", context: "Fluent / Bilingual professional proficiency", type: "standard" },
      { name: "Languages: French & Japanese", context: "French: B1 reading, A2 otherwise. Japanese: A2 reading, A1 otherwise", type: "standard" }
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
    id: "chemist-licensure",
    title: "Chemist Licensure (Registered Chemist - RCh)",
    issuer: "Professional Regulation Commission, Republic of the Philippines",
    date: "Oct 2025",
    category: "Licensure",
    highlight: true
  },
  {
    id: "r-programming-jhu",
    title: "R Programming",
    issuer: "The Johns Hopkins University",
    date: "Jul 2026",
    category: "Data Science & Coding",
    highlight: true
  },
  {
    id: "genome-sequence-sanger",
    title: "Genome Sequence Analysis - Asia",
    issuer: "Wellcome Sanger Institute Scientific Training and Events (United Kingdom)",
    date: "May 2026",
    category: "Bioinformatics & Omics",
    highlight: true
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
    id: "iso-17025",
    title: "ISO/IEC 17025:2017 Laboratory Management System Awareness",
    issuer: "AOAC Southeast Asia & XPRT Analytical Services",
    date: "Aug 2025",
    category: "Laboratory Standards"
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
    id: "game-theory-stanford",
    title: "Game Theory",
    issuer: "Stanford University",
    date: "Sep 2025",
    category: "Data Science & Coding"
  },
  {
    id: "creative-web-design-tesda",
    title: "Creative Web Design",
    issuer: "TESDA / MFI Polytechnic Institute",
    date: "Nov 2021",
    category: "Data Science & Coding"
  },
  {
    id: "nus-oral-presentation",
    title: "Oral Presentation of Study",
    issuer: "National University of Singapore",
    date: "Jul 2025",
    category: "Professional Development"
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
    id: "cisco-it-essentials",
    title: "IT Essentials",
    issuer: "Cisco Networking Academy; MFI Polytechnic Institute Inc.",
    date: "Jun 2019",
    category: "Data Science & Coding"
  }
];

export const awardsData: AwardItem[] = [
  {
    id: "magna-cum-laude",
    title: "Magna Cum Laude (cGPA 3.7 / 4.0)",
    institution: "De La Salle University - Manila",
    date: "Aug 2025",
    description: "B.S. Biochemistry, Minor in Data Science (198 Philippine Credit Units).",
    highlight: true
  },
  {
    id: "outstanding-thesis",
    title: "Outstanding Undergraduate Thesis Award",
    institution: "De La Salle University - Manila",
    date: "Aug 2025",
    description: "For the thesis on bean-derived liprotide nanocarriers to enhance curcumin cytotoxicity against HT-29 colorectal cancer cells.",
    highlight: true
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
    date: "May 2025",
    highlight: true
  },
  {
    id: "dost-excellence",
    title: "DOST Excellence Award",
    institution: "Philippine Department of Science and Technology",
    date: "Sep 2025",
    highlight: true
  },
  {
    id: "nus-ssi-study-award",
    title: "SSI Far East Organization Study Award",
    institution: "National University of Singapore",
    date: "Mar 2025",
    description: "Awarded for outstanding academic status, NUS Science Summer Institute 2025.",
    highlight: true
  },
  {
    id: "dlsu-star-scholar",
    title: "DLSU Star Scholarship Award",
    institution: "De La Salle University - Manila",
    date: "Jun 2021",
    highlight: true
  },
  {
    id: "dost-merit-scholar",
    title: "DOST Merit Scholarship Award",
    institution: "Philippine Department of Science and Technology",
    date: "Sep 2021",
  },
  {
    id: "dlsu-literature-essay",
    title: "3rd Place, Essay Category (36th DLSU Annual Awards for Literature)",
    institution: "De La Salle University - Manila",
    date: "Mar 2022"
  },
  {
    id: "lsgh-highest-honors",
    title: "With Highest Honors",
    institution: "La Salle Green Hills",
    date: "Jun 2021"
  }
];
