import React, { useEffect, useMemo, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { EASE } from './ui';

/** Animated vector redraw of the site logo: an L outline with stacked ridge lines and a dot grid. */
const N = 15;
const STEPS = 64;
const X0 = 52; // left edge of the L frame
const X1 = 440; // right corner of the base
const TOP = 105; // top-left corner of the frame
const CORNER = 383; // y of the right corner

const ridge = (i: number, wave: number) => {
  const t = i / (N - 1);
  const yStart = TOP + t * 335;
  const knee = 150 + t * 6;
  const bump = (1 - t) * (112 + 14 * wave) + 6;
  const centre = 282 + 10 * wave * (1 - t);
  const raw = (x: number) => {
    const drop = (yStart - CORNER) / (1 + Math.exp((x - knee) / 20));
    const hill = bump * Math.exp(-(((x - centre) / 44) ** 2));
    return CORNER + drop - hill * (x > knee - 30 ? 1 : 0.3);
  };
  // Pin every line to the frame: start on the left edge, end in the right corner.
  const c0 = yStart - raw(X0);
  const c1 = CORNER - raw(X1);
  let d = '';
  for (let k = 0; k <= STEPS; k++) {
    const x = X0 + ((X1 - X0) * k) / STEPS;
    const y = Math.min(455, raw(x) + c0 * Math.exp(-(x - X0) / 24) + c1 * Math.exp(-(X1 - x) / 24));
    d += `${k ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
};

export const LogoMark: React.FC<{ className?: string }> = ({ className }) => {
  const ref = useRef<SVGSVGElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.3 });
  const seen = useInView(ref, { amount: 0.3, once: true });
  const still = useMemo(() => Array.from({ length: N }, (_, i) => ridge(i, 0)), []);
  const dots = useMemo(() => {
    const out: { x: number; y: number; k: number }[] = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) if (!(r === 0 && c === 0) && !(r === 3 && (c === 0 || c > 2))) out.push({ x: 236 + c * 27, y: 122 + r * 27, k: r * 6 + c });
    return out;
  }, []);

  useEffect(() => {
    if (reduce || !inView) return;
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const s = (now - start) / 1000;
      for (let i = 0; i < N; i++) paths.current[i]?.setAttribute('d', ridge(i, Math.sin(s * 0.9 - i * 0.35)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce]);

  const draw = (delay: number, dur = 1.4) =>
    reduce ? {} : { initial: { pathLength: 0, opacity: 0 }, animate: seen ? { pathLength: 1, opacity: 1 } : undefined, transition: { duration: dur, ease: EASE, delay } };

  return (
    <svg ref={ref} viewBox="30 30 440 450" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lm-ridge" x1="60" y1="0" x2="432" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#bdb5ab" />
          <stop offset="0.45" stopColor="#c9a79c" />
          <stop offset="0.75" stopColor="#e34234" />
        </linearGradient>
        <linearGradient id="lm-frame" x1="52" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#bdb5ab" />
          <stop offset="0.55" stopColor="#bdb5ab" />
          <stop offset="1" stopColor="#e34234" />
        </linearGradient>
        <linearGradient id="lm-slab" x1="0" y1="45" x2="0" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ebe8e2" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ebe8e2" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <motion.path
        d="M52,105 L145,45 L145,340 L440,383 L350,460 L52,460 Z"
        fill="url(#lm-slab)"
        initial={reduce ? false : { opacity: 0 }}
        animate={seen ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, delay: 0.6 }}
      />
      {still.map((d, i) => (
        <motion.path key={i} ref={(el) => (paths.current[i] = el)} d={d} fill="none" stroke="url(#lm-ridge)" strokeWidth={1.3} strokeOpacity={0.55 + 0.45 * (1 - i / (N - 1))} {...draw(0.4 + i * 0.06, 1.6)} />
      ))}
      <motion.path
        d="M52,105 L145,45 L145,340 M145,340 L440,383 L350,460 L52,460 L52,105"
        fill="none"
        stroke="url(#lm-frame)"
        strokeWidth={3.2}
        strokeLinejoin="round"
        {...draw(0, 1.8)}
      />
      {dots.map((p) => (
        <motion.circle
          key={p.k}
          cx={p.x}
          cy={p.y}
          r={2.2}
          fill="#e34234"
          initial={reduce ? false : { opacity: 0 }}
          animate={seen ? (reduce ? { opacity: 0.8 } : { opacity: [0.25, 0.9, 0.25] }) : undefined}
          transition={reduce ? undefined : { duration: 3.2, repeat: Infinity, delay: 1.4 + ((p.k * 7) % 11) * 0.18, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
};
