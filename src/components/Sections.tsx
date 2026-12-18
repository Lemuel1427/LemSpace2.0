import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowRight, X, Copy, Check, ArrowUp } from 'lucide-react';
import {
  personalInfo,
  projectsData,
  experienceData,
  educationData,
  trainingData,
  membershipsData,
  skillCategories,
  certificationsData,
  awardsData,
} from '../data/portfolioData';
import { Project } from '../types';
import { EASE, Reveal, SectionHead, Rich } from './ui';
import { ProteinCanvas } from './ProteinCanvas';
import { RewiringRing, RewiringBand } from './Rewiring';

const wrap = 'max-w-[1320px] mx-auto px-6 md:px-10';

/* ------------------------------------------------------------------ Nav */
const links = [
  { n: '01', name: 'About', href: '#about' },
  { n: '02', name: 'Research', href: '#research' },
  { n: '03', name: 'Experience', href: '#experience' },
  { n: '04', name: 'Education', href: '#education' },
  { n: '05', name: 'Honours', href: '#honours' },
  { n: '06', name: 'Contact', href: '#contact' },
];

export const Nav: React.FC<{ onOpenCv: () => void }> = ({ onOpenCv }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-rule' : 'border-b border-transparent'
      }`}
    >
      <div className={`${wrap} h-16 flex items-center justify-between`}>
        <a href="#top" className="flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}img/logo.png`} alt="" className="w-8 h-8 rounded-sm bg-paper object-contain p-0.5" />
          <span className="text-sm tracking-tight">Lemuel Angelo Rayel</span>
        </a>
        <nav className="hidden lg:flex items-center gap-7 text-sm text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-paper transition-colors">
              <span className="text-faint mr-1.5 text-xs tabular-nums">{l.n}</span>
              {l.name}
            </a>
          ))}
          <button onClick={onOpenCv} className="text-paper link-sweep cursor-pointer">
            CV
          </button>
        </nav>
        <button className="lg:hidden text-sm text-muted" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="lg:hidden bg-ink border-b border-rule"
          >
            <div className={`${wrap} py-6 flex flex-col gap-4`}>
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-serif text-3xl">
                  <span className="text-faint text-sm font-sans mr-3 tabular-nums">{l.n}</span>
                  {l.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenCv();
                }}
                className="text-left font-serif text-3xl text-accent"
              >
                CV
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

/* ----------------------------------------------------------------- Hero */
const NameLine: React.FC<{ children: React.ReactNode; delay: number; className?: string }> = ({ children, delay, className }) => {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span
        className={`block ${className ?? ''}`}
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
};

export const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -80]);
  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] flex items-end overflow-hidden">
      <motion.div style={{ opacity: fade }} className="absolute inset-x-0 top-16 h-[42svh] lg:top-0 lg:bottom-0 lg:h-auto lg:left-[42%]">
        <ProteinCanvas className="w-full h-full" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:via-ink/20" />
      <motion.div style={{ y: lift }} className={`${wrap} relative w-full pb-14 md:pb-20 pt-32`}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-sm text-muted mb-6"
        >
          Registered Chemist <span className="text-faint mx-2">/</span> MS Data Science, De La Salle University - Manila
        </motion.p>
        <h1 className="font-serif text-[17vw] md:text-[11vw] lg:text-[9.5rem] leading-[0.95] tracking-[-0.02em]">
          <NameLine delay={0.25}>Lemuel Angelo</NameLine>
          <NameLine delay={0.4} className="italic text-accent">
            Rayel
          </NameLine>
        </h1>
        <div className="mt-10 grid md:grid-cols-12 gap-8 items-end">
          <Reveal delay={0.7} className="md:col-span-7">
            <p className="text-lg md:text-xl leading-snug text-paper/90">
              Experimental and computational biochemist for the known unknowns.<br />Molecular data scientist for the unknown unknowns.
            </p>
          </Reveal>
          <Reveal delay={0.85} className="md:col-span-4 md:col-start-9">
            <p className="text-xs text-faint leading-relaxed">
              <span className="text-muted">Fig. 1.</span> C&alpha; trace of the RIPK1 kinase domain dimer (PDB 6RLN), the
              structure behind my molecular dynamics study. Chain B in red.
            </p>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
};

/* ---------------------------------------------------------------- About */
export const About: React.FC = () => {
  const paras = personalInfo.fullBio.split(/\n\s*\n/);
  const facts = [
    ['Based in', 'San Pedro, Laguna & Manila, Philippines'],
    ['Studying', 'MS Data Science, DLSU (2026 - )'],
    ['Licence', 'Registered Chemist (PRC, 2025)'],
    ['Degree', 'BS Biochemistry, Magna Cum Laude'],
    ['Languages', 'English, Filipino; French and Japanese (basic)'],
    ['Music', 'Passionate violinist'],
  ];
  return (
    <section id="about" className={`${wrap} py-28 md:py-40`}>
      <SectionHead num="01" title="About" />
      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        <Reveal className="md:col-span-5">
          <figure>
            <div className="overflow-hidden">
              <motion.img
                src={`${import.meta.env.BASE_URL}img/lab-fumehood.jpg`}
                alt="Lemuel at a fume hood in the DLSU chemistry laboratory"
                className="w-full aspect-[4/5] object-cover grayscale-[35%] contrast-[1.05]"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: EASE }}
              />
            </div>
            <figcaption className="mt-3 text-xs text-faint">
              <span className="text-muted">Fig. 2.</span> At the bench, National University of Singapore.
            </figcaption>
          </figure>
        </Reveal>
        <div className="md:col-span-7 md:pt-2">
          {paras.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={`${i === 0 ? 'text-2xl md:text-3xl leading-snug' : 'text-base md:text-lg text-muted leading-relaxed'} mb-6`}>
                {p.trim()}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <dl className="mt-10 border-t border-rule">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 gap-4 py-3 border-b border-rule text-sm">
                  <dt className="text-faint">{k}</dt>
                  <dd className="col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------------- Featured (scroll-told) */
const featured = [
  {
    key: 'liprotides',
    when: '2025 - 2026',
    where: 'De La Salle University - Manila',
    title: 'Bean-derived liprotide nanocarriers for curcumin',
    body: 'Mung bean and soybean protein-oleic acid complexes that carry curcumin against HT-29 colorectal cancer cells. Mung albumin liprotides encapsulated the most curcumin (91%), while soy globulin liprotides were cytotoxic on their own, cutting HT-29 viability to 67% and to 61% once loaded with curcumin. Our undergraduate thesis, which received the Outstanding Undergraduate Thesis Award.',
    meta: 'Accepted, Chemical Papers (Springer Nature). Co-first author (of 5).',
    visual: 'photo' as const,
  },
  {
    key: 'rewiring',
    when: '2026',
    where: 'Academia Sinica, Institute of Chemistry (Taipei)',
    title: 'Network rewiring across four lung cancer proteomes',
    body: 'Which proteins stop moving together as a tumour changes? I built differential correlation networks for four lung cancer cohorts and 11 group contrasts, then tested whether rewiring finds what abundance, WGCNA and STRING miss. In chromosomally unstable tumours, most significant pairs did not just weaken: they reversed. Machine learning then asked whether rewired proteins help classify patients: adding them lifted AUC from about 0.88 to 0.96 in one cohort, but abundance alone stayed ahead in another, so the gain depends on the cohort.',
    meta: 'Independent project during my internship in the Yu-Ju Chen Lab. Written in R.',
    visual: 'network' as const,
  },
  {
    key: 'ripk1',
    when: '2025 - present',
    where: 'De La Salle University - Manila',
    title: 'Structural and energy networks of the RIPK1 kinase domain',
    body: 'Three microsecond-long simulations of a pair of RIPK1 kinase domains, the switch between cell survival and death. The two chains never came apart, but they reorganised their interface, and one chain shifted asymmetrically at its \u03b1C helix and activation loop. Energy networks show the pair held together mainly by conserved salt bridges.',
    meta: 'Primary research, 1st author. Manuscripts in preparation.',
    visual: 'protein' as const,
  },
];

const FeaturedStep: React.FC<{ i: number; item: (typeof featured)[number]; onActive: (i: number) => void }> = ({ i, item, onActive }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  return (
    <div ref={ref} className="min-h-[70vh] lg:min-h-[85vh] flex flex-col justify-center py-10">
      <div className="lg:hidden mb-8">
        <FeaturedVisual kind={item.visual} />
      </div>
      <Reveal>
        <p className="text-sm text-faint mb-4">
          <span className="text-accent tabular-nums mr-3">{String(i + 1).padStart(2, '0')}</span>
          {item.when} <span className="mx-2">/</span> {item.where}
        </p>
        <h3 className="font-serif text-4xl md:text-5xl leading-[1.02] tracking-tight mb-6">{item.title}</h3>
        <p className="text-base md:text-lg text-muted leading-relaxed max-w-xl">{item.body}</p>
        <p className="mt-6 text-sm text-paper/80">{item.meta}</p>
      </Reveal>
    </div>
  );
};

const FeaturedVisual: React.FC<{ kind: 'photo' | 'network' | 'protein' }> = ({ kind }) => {
  if (kind === 'photo')
    return (
      <figure>
        <img src={`${import.meta.env.BASE_URL}img/lab-balance.jpg`} alt="Lemuel weighing a sample on an analytical balance" className="w-full aspect-[4/5] object-cover grayscale-[35%]" />
        <figcaption className="mt-3 text-xs text-faint">
          <span className="text-muted">Fig. 3.</span> Weighing samples on an analytical balance, National University of Singapore.
        </figcaption>
      </figure>
    );
  if (kind === 'network')
    return (
      <figure>
        <div className="aspect-[4/5] flex flex-col justify-center bg-ink-2 border border-rule px-4 py-6">
          <RewiringRing />
        </div>
        <figcaption className="mt-3 text-xs text-faint">
          <span className="text-muted">Fig. 4.</span> Top rewired protein pairs between chromosomally stable and unstable lung adenocarcinomas (my reanalysis of Satpathy et al., 2025). Each edge is a pair&rsquo;s Spearman correlation within one group; width follows its strength.
        </figcaption>
      </figure>
    );
  return (
    <figure>
      <div className="aspect-[4/5] bg-ink-2 border border-rule">
        <ProteinCanvas className="w-full h-full" drawInMs={1800} />
      </div>
      <figcaption className="mt-3 text-xs text-faint">
        <span className="text-muted">Fig. 5.</span> RIPK1 kinase domain dimer, PDB 6RLN.
      </figcaption>
    </figure>
  );
};

export const Featured: React.FC = () => {
  const [active, setActive] = useState(0);
  const onActive = React.useCallback((i: number) => setActive(i), []);
  return (
    <section id="research" className={`${wrap} pt-10 md:pt-20`}>
      <SectionHead num="02" title="Selected research" note="Three pieces of work that show the range, from the wet lab to network statistics to the simulation box." />
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6">
          {featured.map((f, i) => (
            <FeaturedStep key={f.key} i={i} item={f} onActive={onActive} />
          ))}
        </div>
        <div className="hidden lg:block lg:col-span-5 lg:col-start-8">
          <div className="sticky top-[14vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={featured[active].key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <FeaturedVisual kind={featured[active].visual} />
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex gap-2">
              {featured.map((f, i) => (
                <span key={f.key} className={`h-px flex-1 transition-colors duration-500 ${i <= active ? 'bg-accent' : 'bg-rule'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------ Research index */
const ProjectPanel: React.FC<{ project: Project | null; onClose: () => void }> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.documentElement.classList.add('lenis-stopped');
    return () => {
      window.removeEventListener('keydown', k);
      document.documentElement.classList.remove('lenis-stopped');
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
          <motion.aside
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute right-0 top-0 h-full w-full max-w-2xl bg-ink-2 border-l border-rule overflow-y-auto"
          >
            <div className="p-8 md:p-12">
              <div className="flex justify-between items-start text-sm text-faint">
                <span>
                  {project.date} <span className="mx-2">/</span> {project.category} <span className="mx-2">/</span> {project.status}
                </span>
                <button onClick={onClose} aria-label="Close" className="text-muted hover:text-paper transition-colors cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h3 className="mt-8 font-serif text-4xl md:text-5xl leading-[1.02] tracking-tight"><Rich text={project.title} /></h3>
              <p className="mt-3 text-muted"><Rich text={project.subtitle} /></p>
              <p className="mt-6 text-sm">
                <span className="text-faint">Role: </span>
                {project.role}
              </p>
              {project.publicationInfo?.journal && (
                <p className="mt-1 text-sm">
                  <span className="text-faint">Publication: </span>
                  {project.publicationInfo.journal} ({project.publicationInfo.publisher}), {project.publicationInfo.authorship}
                </p>
              )}
              <p className="mt-8 text-lg leading-relaxed text-paper/90"><Rich text={project.abstract} /></p>
              {project.methodologies.length > 0 && (<>
              <h4 className="mt-10 mb-3 text-sm text-faint">Methods</h4>
              <ul className="space-y-2 text-sm text-muted leading-relaxed">
                {project.methodologies.map((m) => (
                  <li key={m} className="pl-4 relative before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-px before:bg-accent">
                    <Rich text={m} />
                  </li>
                ))}
              </ul>
              </>)}
              {project.keyOutcomes.length > 0 && (<>
              <h4 className="mt-8 mb-3 text-sm text-faint">Outcomes</h4>
              <ul className="space-y-2 text-sm leading-relaxed">
                {project.keyOutcomes.map((m) => (
                  <li key={m} className="pl-4 relative before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-px before:bg-paper">
                    <Rich text={m} />
                  </li>
                ))}
              </ul>
              </>)}
              {project.tools.length > 0 && (
                <p className="mt-8 text-sm text-muted">
                  <span className="text-faint">Tools: </span>
                  {project.tools.join(' · ')}
                </p>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

type SortKey = 'curated' | 'date' | 'name' | 'topic' | 'status';
const STATUS_ORDER = ['Active Research', 'Under Review', 'Accepted', 'Completed Thesis', 'Completed', 'Completed Project', 'Proposed'];
const years = (d: string) => {
  const ys = (d.match(/\d{4}/g) || []).map(Number);
  const ongoing = /current/i.test(d);
  return { end: ongoing ? 9999 : Math.max(...ys, 0), start: ys.length ? Math.min(...ys) : 9999 };
};
const plain = (t: string) => t.replace(/\*/g, '');
const byDate = (a: Project, b: Project) => {
  const A = years(a.date), B = years(b.date);
  return B.end - A.end || B.start - A.start;
};
const sorters: Record<Exclude<SortKey, 'curated'>, (a: Project, b: Project) => number> = {
  date: byDate,
  name: (a, b) => plain(a.title).localeCompare(plain(b.title)),
  topic: (a, b) => a.category.localeCompare(b.category) || byDate(a, b),
  status: (a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || byDate(a, b),
};

export const ResearchIndex: React.FC = () => {
  const [active, setActive] = useState<Project | null>(null);
  const [sort, setSort] = useState<{ key: SortKey; asc: boolean }>({ key: 'curated', asc: true });
  const reduce = useReducedMotion();
  const close = React.useCallback(() => setActive(null), []);
  const list = React.useMemo(() => {
    if (sort.key === 'curated') return projectsData;
    const out = [...projectsData].sort(sorters[sort.key]);
    return sort.asc ? out : out.reverse();
  }, [sort]);
  const choose = (key: SortKey) =>
    setSort((s) => (s.key === key && key !== 'curated' ? { key, asc: !s.asc } : { key, asc: true }));
  const SortBtn: React.FC<{ k: SortKey; label: string; className?: string }> = ({ k, label, className = '' }) => {
    const on = sort.key === k;
    return (
      <button
        type="button"
        onClick={() => choose(k)}
        aria-pressed={on}
        className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${on ? 'text-paper' : 'text-faint hover:text-muted'} ${className}`}
      >
        {label}
        {k !== 'curated' && (
          <span aria-hidden className={`text-accent transition-opacity ${on ? 'opacity-100' : 'opacity-0'}`}>
            {on && !sort.asc ? '\u2191' : '\u2193'}
          </span>
        )}
      </button>
    );
  };
  return (
    <section className={`${wrap} py-24 md:py-32`}>
      <Reveal>
        <div className="flex items-baseline justify-between mb-6">
          <h3 className="font-serif text-3xl md:text-4xl">All projects</h3>
          <span className="text-sm text-faint tabular-nums">{projectsData.length} entries</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm mb-4 md:hidden" role="group" aria-label="Sort projects">
          <span className="text-faint">Sort</span>
          <SortBtn k="curated" label="Selected" />
          <SortBtn k="date" label="Date" />
          <SortBtn k="name" label="Name" />
          <SortBtn k="topic" label="Topic" />
          <SortBtn k="status" label="Status" />
        </div>
        <div className="hidden md:grid grid-cols-12 gap-4 pb-3 text-sm" role="group" aria-label="Sort projects">
          <SortBtn k="date" label="Date" className="col-span-2" />
          <span className="col-span-6 flex items-center gap-5">
            <SortBtn k="name" label="Name" />
            <SortBtn k="curated" label="Selected order" />
          </span>
          <SortBtn k="topic" label="Topic" className="col-span-2" />
          <SortBtn k="status" label="Status" className="col-span-2 justify-end" />
        </div>
      </Reveal>
      <ul className="border-t border-rule">
        {list.map((p) => (
          <motion.li key={p.id} layout={reduce ? false : 'position'} transition={{ duration: 0.6, ease: EASE }}>
            <button
              onClick={() => setActive(p)}
              className="group w-full text-left grid grid-cols-12 gap-4 py-5 border-b border-rule items-baseline cursor-pointer"
            >
              <span className="col-span-3 md:col-span-2 text-sm text-faint tabular-nums">{p.date}</span>
              <span className="col-span-9 md:col-span-6 text-lg md:text-xl leading-snug transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-2">
                <Rich text={p.title} />
              </span>
              <span className="hidden md:block col-span-2 text-sm text-muted">{p.category}</span>
              <span className="hidden md:flex col-span-2 justify-end items-center gap-2 text-sm text-muted group-hover:text-paper transition-colors">
                {p.status}
                <ArrowRight className="w-4 h-4 text-accent opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500" />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
      <ProjectPanel project={active} onClose={close} />
    </section>
  );
};

/* -------------------------------------------------------------- Journey */
const place = (lon: number, lat: number) => [40 + (lon - 100) * 12, 40 + (40 - lat) * 12] as const;
const MNL = place(121.0, 14.6);
const stops = [
  { name: 'Singapore', sub: 'NUS Science Summer Institute; AOAC SEA training, 2025', at: place(103.8, 1.35), end: false },
  { name: 'Taipei', sub: 'Academia Sinica, Institute of Chemistry, 2026', at: place(121.56, 25.03), end: true },
  { name: 'Tokyo', sub: 'GCI World 2026, The University of Tokyo', at: place(139.7, 35.68), end: true },
];

export const Journey: React.FC = () => {
  const reduce = useReducedMotion();
  const mapRef = useRef<SVGSVGElement>(null);
  const seen = useInView(mapRef, { once: true, amount: 0.25 });
  const show = reduce || seen;
  const arc = (a: readonly [number, number], b: readonly [number, number]) => {
    const mx = (a[0] + b[0]) / 2;
    const my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    return `M${a[0]},${a[1]} Q${mx + dy * 0.2},${my - dx * 0.2} ${b[0]},${b[1]}`;
  };
  return (
    <section className={`${wrap} py-20 md:py-28`}>
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <Reveal className="lg:col-span-4">
          <h3 className="font-serif text-4xl md:text-5xl leading-[1.02] tracking-tight">Manila, and outward.</h3>
          <p className="mt-5 text-muted leading-relaxed">
            Based in Manila, with training and research in Singapore and Taipei, and data science coursework with the University of Tokyo.
          </p>
        </Reveal>
        <div className="lg:col-span-8">
          <svg ref={mapRef} viewBox="0 30 640 520" className="w-full" role="img" aria-label="Arcs from Manila to Singapore, Taipei and Tokyo">
            {/* faint graticule */}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={580} stroke="#1b1b1d" />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`h${i}`} x1={0} y1={i * 80} x2={640} y2={i * 80} stroke="#1b1b1d" />
            ))}
            {stops.map((s, i) => (
              <motion.path
                key={s.name}
                d={arc(MNL, s.at)}
                fill="none"
                stroke="#e34234"
                strokeWidth={1.25}
                initial={reduce ? false : { pathLength: 0 }}
                animate={show ? { pathLength: 1 } : undefined}
                transition={{ duration: 1.6, ease: EASE, delay: 0.2 + i * 0.35 }}
              />
            ))}
            <circle cx={MNL[0]} cy={MNL[1]} r={5} fill="#e34234" />
            <circle cx={MNL[0]} cy={MNL[1]} r={11} fill="none" stroke="#e34234" strokeOpacity={0.4} />
            <text x={MNL[0] + 16} y={MNL[1] + 5} fill="#ebe8e2" fontSize="16" fontFamily="Instrument Serif">
              Manila
            </text>
            {stops.map((s, i) => (
              <motion.g
                key={s.name}
                initial={reduce ? false : { opacity: 0 }}
                animate={show ? { opacity: 1 } : undefined}
                transition={{ duration: 0.8, delay: 1.2 + i * 0.35 }}
              >
                <circle cx={s.at[0]} cy={s.at[1]} r={3.5} fill="#ebe8e2" />
                <text x={s.at[0] + (s.end ? -12 : 12)} y={s.at[1] + (s.end ? -14 : 5)} textAnchor={s.end ? 'end' : 'start'} fill="#ebe8e2" fontSize="16" fontFamily="Instrument Serif">
                  {s.name}
                </text>
                <text x={s.at[0] + (s.end ? -12 : 12)} y={s.at[1] + (s.end ? -32 : 22)} textAnchor={s.end ? 'end' : 'start'} fill="#8c8982" fontSize="10" fontFamily="Inter Tight">
                  {s.sub}
                </text>
              </motion.g>
            ))}
          </svg>
          <ul className="md:hidden mt-6 space-y-3 text-sm">
            {stops.map((s) => (
              <li key={s.name} className="flex gap-3">
                <span className="font-serif text-lg w-24 shrink-0">{s.name}</span>
                <span className="text-muted">{s.sub}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* ----------------------------------------------------------- Experience */
export const Experience: React.FC = () => (
  <section id="experience" className={`${wrap} py-28 md:py-40`}>
    <SectionHead num="03" title="Experience" />
    <div className="border-t border-rule">
      {experienceData.map((e) => (
        <Reveal key={e.id} y={16}>
          <article className="grid md:grid-cols-12 gap-4 md:gap-8 py-10 border-b border-rule">
            <div className="md:col-span-3 text-sm text-faint">
              <div className="tabular-nums">{e.period}</div>
              <div>{e.location}</div>
              {e.id === 'up-manila-intern' && (
                <figure className="mt-6 max-w-[240px]">
                  <img src={`${import.meta.env.BASE_URL}img/lab-upmanila.jpg`} alt="Lemuel pipetting in a biosafety cabinet at UP Manila" loading="lazy" className="w-full aspect-[4/5] object-cover grayscale-[35%]" />
                  <figcaption className="mt-2 text-xs text-faint leading-snug">
                    <span className="text-muted">Fig. 6.</span> Cell culture work in the biosafety cabinet, UP Manila.
                  </figcaption>
                </figure>
              )}
            </div>
            <div className="md:col-span-9">
              <h3 className="font-serif text-3xl md:text-4xl leading-tight">{e.role}</h3>
              <p className="mt-1 text-muted">
                {e.organization}
                {e.department ? `, ${e.department}` : ''}
              </p>
              <ul className="mt-5 space-y-2 text-sm md:text-base text-paper/80 leading-relaxed max-w-3xl">
                {e.description.map((d) => (
                  <li key={d} className="pl-4 relative before:absolute before:left-0 before:top-[0.7em] before:w-1.5 before:h-px before:bg-accent">
                    <Rich text={d} />
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-faint">{e.skillsUsed.join(' · ')}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);

/* ------------------------------------------------------------ Education */
export const Education: React.FC = () => (
  <section id="education" className={`${wrap} py-28 md:py-40`}>
    <SectionHead num="04" title="Education & training" />
    <div className="grid md:grid-cols-2 gap-px bg-rule border border-rule">
      {educationData.map((ed) => (
        <Reveal key={ed.id} className="bg-ink p-8 md:p-10">
          <p className="text-sm text-faint tabular-nums">{ed.period}</p>
          <h3 className="mt-4 font-serif text-3xl leading-tight">{ed.degree}</h3>
          <p className="mt-1 text-muted">{ed.institution}</p>
          {ed.grade && <p className="mt-5 text-sm">{ed.grade}</p>}
          {ed.honors && <p className="mt-1 text-sm text-muted">{ed.honors}</p>}
          {ed.thesis && (
            <p className="mt-5 text-sm text-muted italic leading-relaxed">
              <span className="not-italic text-faint">Thesis: </span>
              {ed.thesis}
            </p>
          )}
          <p className="mt-5 text-xs text-faint">{ed.focusAreas.join(' · ')}</p>
        </Reveal>
      ))}
    </div>
    <div className="mt-20">
      <Reveal>
        <h3 className="font-serif text-3xl md:text-4xl mb-8">Training</h3>
      </Reveal>
      <div className="border-t border-rule">
        {trainingData.map((t) => (
          <Reveal key={t.id} y={12}>
            <div className="grid md:grid-cols-12 gap-3 md:gap-8 py-6 border-b border-rule">
              <div className="md:col-span-3 text-sm text-faint">
                <div className="tabular-nums">{t.period}</div>
                <div>{t.location}</div>
              </div>
              <div className="md:col-span-9">
                <p className="text-lg leading-snug">{t.title}</p>
                <p className="text-sm text-muted">{t.institution}</p>
                {t.summary && <p className="mt-2 text-sm text-faint leading-relaxed max-w-3xl">{t.summary}</p>}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* -------------------------------------------------------------- Honours */
export const Honours: React.FC = () => {
  const certs = certificationsData.filter((c) => c.category !== 'Licensure');
  return (
    <section id="honours" className={`${wrap} py-28 md:py-40`}>
      <SectionHead num="05" title="Honours & certificates" />
      <Reveal>
        <div className="mb-20 grid md:grid-cols-12 gap-6 items-baseline border-b border-rule pb-10">
          <span className="md:col-span-3 text-sm text-faint">Oct 2025</span>
          <p className="md:col-span-9 font-serif text-3xl md:text-5xl leading-tight">
            Registered Chemist <span className="text-muted">(RCh)</span>, Professional Regulation Commission, Philippines.
          </p>
        </div>
      </Reveal>
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h3 className="text-sm text-faint mb-4">Awards</h3>
          <ul className="border-t border-rule">
            {awardsData.map((a) => (
              <Reveal key={a.id} y={10}>
                <li className="grid grid-cols-12 gap-3 py-4 border-b border-rule">
                  <span className="col-span-3 text-sm text-faint tabular-nums">{a.date}</span>
                  <div className="col-span-9">
                    <p className="leading-snug">{a.title}</p>
                    <p className="text-sm text-muted">{a.institution}</p>
                    {a.description && <p className="mt-1 text-sm text-faint">{a.description}</p>}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm text-faint mb-4">Certificates</h3>
          <ul className="border-t border-rule">
            {certs.map((c) => (
              <Reveal key={c.id} y={10}>
                <li className="grid grid-cols-12 gap-3 py-4 border-b border-rule">
                  <span className="col-span-3 text-sm text-faint tabular-nums">{c.date}</span>
                  <div className="col-span-9">
                    <p className="leading-snug">{c.title}</p>
                    <p className="text-sm text-muted">{c.issuer}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------------------------- Skills */
export const Skills: React.FC = () => (
  <section className={`${wrap} pb-28 md:pb-40`}>
    <Reveal>
      <h3 className="font-serif text-3xl md:text-4xl mb-10">Toolkit</h3>
    </Reveal>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
      {skillCategories.map((cat, i) => (
        <Reveal key={cat.id} delay={i * 0.08}>
          <h4 className="text-sm text-accent mb-4">{cat.title}</h4>
          <ul className="space-y-3">
            {cat.skills.map((s) => (
              <li key={s.name}>
                <p className="text-sm leading-snug">{s.name}</p>
                {s.context && <p className="text-xs text-faint leading-snug">{s.context}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </section>
);

/* -------------------------------------------------------------- Contact */
export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id="contact" className={`${wrap} py-28 md:py-40`}>
      <SectionHead num="06" title="Contact" />
      <Reveal>
        <p className="text-muted text-lg max-w-xl mb-10">
          For research collaborations or questions about my work, email is the best way to reach me.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`mailto:${personalInfo.email}`} className="font-serif text-4xl sm:text-6xl md:text-7xl tracking-tight link-sweep break-all">
            {personalInfo.email}
          </a>
          <button onClick={copy} aria-label="Copy email address" className="text-muted hover:text-paper transition-colors cursor-pointer">
            {copied ? <Check className="w-5 h-5 text-accent" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
        <a
          href={personalInfo.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-lg link-sweep"
        >
          LinkedIn <ArrowUpRight className="w-4 h-4 text-accent" />
        </a>
      </Reveal>
      <div className="mt-24">
        <h3 className="text-sm text-faint mb-4">Memberships</h3>
        <ul className="grid md:grid-cols-2 gap-x-16 border-t border-rule">
          {membershipsData.map((m) => (
            <li key={m.name} className="grid grid-cols-12 gap-3 py-4 border-b border-rule text-sm">
              <span className="col-span-3 text-faint tabular-nums">{m.period}</span>
              <div className="col-span-9">
                <p>{m.name}</p>
                <p className="text-muted">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Reveal className="mt-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6 border-t border-rule pt-6">
          <p className="font-serif text-3xl md:text-4xl">Things that move together, until they don&rsquo;t.</p>
        </div>
        <RewiringBand />
        <p className="mt-3 text-xs text-faint max-w-3xl">
          <span className="text-muted">Fig. 7.</span> The same pairs as Fig. 4, one per row. Each dot slides between the pair&rsquo;s correlation in stable and unstable tumours; all of them cross zero. Values are from my report&rsquo;s pair-level figure (BH q &lt; 0.05).
        </p>
      </Reveal>
    </section>
  );
};

/* --------------------------------------------------------------- Footer */
export const Footer: React.FC = () => (
  <footer className={`${wrap} py-10 border-t border-rule flex flex-wrap items-center justify-between gap-4 text-sm text-faint`}>
    <span>&copy; {new Date().getFullYear()} Lemuel Angelo Rayel</span>
    <a href="#top" className="inline-flex items-center gap-2 hover:text-paper transition-colors">
      Back to top <ArrowUp className="w-4 h-4" />
    </a>
  </footer>
);
