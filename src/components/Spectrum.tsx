import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE } from './ui';

/**
 * Illustrative CID MS/MS spectrum of a hypothetical phosphopeptide,
 * VLE(pS)PEGLFR, precursor [M+2H]2+ m/z 613.8. Fragment m/z values are
 * computed from monoisotopic residue masses. The dominant peak is the
 * neutral loss of H3PO4 (98 Da, 49 m/z at 2+), typical of phosphoserine.
 * Intensities are illustrative, not measured data.
 */
const MZ_MIN = 100;
const MZ_MAX = 1100;
const X0 = 46;
const X1 = 500;
const Y0 = 250;
const Y1 = 40;
const x = (mz: number) => X0 + ((mz - MZ_MIN) / (MZ_MAX - MZ_MIN)) * (X1 - X0);
const y = (rel: number) => Y0 - (rel / 100) * (Y0 - Y1);

const labelled = [
  { mz: 175.1, rel: 22, label: 'y1' },
  { mz: 213.2, rel: 14, label: 'b2' },
  { mz: 322.2, rel: 28, label: 'y2' },
  { mz: 435.3, rel: 24, label: 'y3' },
  { mz: 492.3, rel: 38, label: 'y4' },
  { mz: 564.8, rel: 100, label: '[M+2H−H₃PO₄]²⁺', accent: true },
  { mz: 613.8, rel: 15, label: '[M+2H]²⁺' },
  { mz: 718.4, rel: 47, label: 'y6' },
  { mz: 885.4, rel: 33, label: 'y7' },
  { mz: 1014.4, rel: 19, label: 'y8' },
];

export const Spectrum: React.FC<{ className?: string }> = ({ className }) => {
  const reduce = useReducedMotion();
  const noise = useMemo(() => {
    let seed = 11;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    return Array.from({ length: 70 }, () => ({ mz: MZ_MIN + 10 + rnd() * (MZ_MAX - MZ_MIN - 20), rel: 1 + rnd() ** 2 * 9 }));
  }, []);
  const peaks = [...noise.map((n) => ({ ...n, label: '', accent: false })), ...labelled].sort((a, b) => a.mz - b.mz);

  return (
    <svg viewBox="0 0 520 300" className={className} role="img" aria-label="Illustrative MS/MS spectrum of a doubly charged phosphopeptide">
      <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#3a3a3d" />
      <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 6} stroke="#3a3a3d" />
      {[200, 400, 600, 800, 1000].map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={Y0} y2={Y0 + 4} stroke="#3a3a3d" />
          <text x={x(t)} y={Y0 + 16} fill="#5b5955" fontSize="9" textAnchor="middle" fontFamily="Inter Tight">
            {t}
          </text>
        </g>
      ))}
      {[0, 50, 100].map((t) => (
        <text key={t} x={X0 - 6} y={y(t) + 3} fill="#5b5955" fontSize="9" textAnchor="end" fontFamily="Inter Tight">
          {t}
        </text>
      ))}
      <text x={X1} y={Y0 + 32} fill="#8c8982" fontSize="10" textAnchor="end" fontFamily="Inter Tight" fontStyle="italic">
        m/z
      </text>
      <text x={14} y={(Y0 + Y1) / 2} fill="#8c8982" fontSize="10" textAnchor="middle" fontFamily="Inter Tight" transform={`rotate(-90 14 ${(Y0 + Y1) / 2})`}>
        Relative abundance (%)
      </text>
      {peaks.map((p, i) => (
        <motion.line
          key={i}
          x1={x(p.mz)}
          x2={x(p.mz)}
          y1={Y0}
          y2={y(p.rel)}
          stroke={p.accent ? '#e34234' : '#ebe8e2'}
          strokeOpacity={p.label ? 0.95 : 0.35}
          strokeWidth={p.accent ? 1.8 : p.label ? 1.2 : 0.8}
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.008 }}
        />
      ))}
      {labelled.map((p) => (
        <motion.text
          key={p.label}
          x={x(p.mz) + (p.accent ? 5 : 0)}
          y={y(p.rel) - 5}
          fill={p.accent ? '#e34234' : '#ebe8e2'}
          fontSize={p.accent ? 10 : 9}
          textAnchor={p.accent ? 'start' : 'middle'}
          fontFamily="Inter Tight"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          {p.label}
        </motion.text>
      ))}
      <text x={x(564.8) + 5} y={y(100) + 9} fill="#8c8982" fontSize="8.5" fontFamily="Inter Tight">
        −98 Da (−49 m/z at 2+)
      </text>
    </svg>
  );
};
