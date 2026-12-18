import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from './ui';

/** Stylised mass spectrum: peaks rise in sequence when scrolled into view. */
export const Spectrum: React.FC<{ className?: string }> = ({ className }) => {
  const reduce = useReducedMotion();
  const peaks = useMemo(() => {
    // deterministic pseudo-random peaks
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const out: { x: number; h: number }[] = [];
    for (let i = 0; i < 64; i++) {
      const x = 20 + i * 7.5 + rnd() * 3;
      const base = rnd() ** 3 * 120;
      const cluster = [12, 27, 41, 52].some((c) => Math.abs(i - c) < 2) ? 140 + rnd() * 60 : 0;
      out.push({ x, h: Math.max(4, base + cluster) });
    }
    return out;
  }, []);

  return (
    <svg viewBox="0 0 520 300" className={className} role="img" aria-label="Stylised mass spectrum">
      <line x1="16" y1="270" x2="510" y2="270" stroke="#252527" />
      {[0, 1, 2, 3, 4].map((t) => (
        <text key={t} x={20 + t * 120} y="290" fill="#5b5955" fontSize="10" fontFamily="Inter Tight">
          {400 + t * 300}
        </text>
      ))}
      <text x="500" y="290" fill="#5b5955" fontSize="10" textAnchor="end" fontFamily="Inter Tight">
        m/z
      </text>
      {peaks.map((p, i) => {
        const tall = p.h > 130;
        return (
          <motion.line
            key={i}
            x1={p.x}
            x2={p.x}
            y1={270}
            y2={270 - p.h}
            stroke={tall ? '#e34234' : '#ebe8e2'}
            strokeOpacity={tall ? 0.95 : 0.45}
            strokeWidth={tall ? 1.6 : 1}
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.018 }}
          />
        );
      })}
    </svg>
  );
};
