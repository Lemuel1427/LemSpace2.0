import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';

export const EASE = [0.22, 1, 0.36, 1] as const;

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; y?: number }> = ({
  children,
  delay = 0,
  className,
  y = 24,
}) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
};

export const SectionHead: React.FC<{ num: string; title: string }> = ({ num, title }) => (
  <div className="border-t border-rule pt-6 mb-14 md:mb-20 grid grid-cols-12 gap-6 items-baseline">
    <span className="col-span-2 md:col-span-1 text-sm text-faint tabular-nums">{num}</span>
    <Reveal className="col-span-10 md:col-span-7">
      <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tight">{title}</h2>
    </Reveal>
  </div>
);

export const useSmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href')!;
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement);
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, []);
};

// Inline marks: *scientific name* is italic, ^3+^ is superscript, ~2~ is subscript.
const MARKS = { '*': 'em', '^': 'sup', '~': 'sub' } as const;
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*[^*]+\*|\^[^^]+\^|~[^~]+~)/g).map((part, i) => {
      const Tag = part.length > 2 && part[0] === part[part.length - 1] ? MARKS[part[0] as keyof typeof MARKS] : undefined;
      return Tag ? <Tag key={i}>{part.slice(1, -1)}</Tag> : <React.Fragment key={i}>{part}</React.Fragment>;
    })}
  </>
);
