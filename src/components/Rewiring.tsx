import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * Top rewired protein pairs between chromosomally unstable and stable lung
 * adenocarcinomas (reanalysis of Satpathy et al., 2025, Cancer Cell), from the
 * differential correlation project. Values are the Spearman correlations of
 * each pair within each group, read from the report's pair-level figure
 * (BH q < 0.05). One pair with an unannotated protein is left out.
 */
export const PAIRS: { a: string; b: string; unstable: number; stable: number }[] = [
  { a: 'KLC4', b: 'OTULIN', unstable: 0.29, stable: -0.39 },
  { a: 'LAMC1', b: 'WDR1', unstable: -0.55, stable: 0.08 },
  { a: 'CPM', b: 'RFC3', unstable: -0.47, stable: 0.15 },
  { a: 'TRPC6', b: 'LILRB4', unstable: 0.25, stable: -0.38 },
  { a: 'MAGI1', b: 'LILRB1', unstable: 0.15, stable: -0.47 },
  { a: 'IST1', b: 'BCAT1', unstable: 0.35, stable: -0.27 },
  { a: 'RPL35', b: 'CYBRD1', unstable: -0.32, stable: 0.29 },
  { a: 'PSMD5', b: 'TUBB', unstable: 0.48, stable: -0.13 },
  { a: 'DSTN', b: 'PARVG', unstable: 0.15, stable: -0.45 },
  { a: 'RFC4', b: 'CPM', unstable: -0.45, stable: 0.15 },
  { a: 'LAMC1', b: 'GNPDA2', unstable: -0.46, stable: 0.15 },
  { a: 'NID1', b: 'WDR1', unstable: -0.57, stable: 0.03 },
  { a: 'TUBB', b: 'ANP32B', unstable: 0.42, stable: -0.18 },
  { a: 'TRIM29', b: 'CST3', unstable: -0.31, stable: 0.28 },
  { a: 'NID1', b: 'GNPDA2', unstable: -0.44, stable: 0.15 },
  { a: 'ICAM1', b: 'PAPLN', unstable: 0.36, stable: -0.23 },
  { a: 'IFIT5', b: 'PDXDC1', unstable: 0.44, stable: -0.16 },
  { a: 'GGCT', b: 'RAPGEF1', unstable: 0.3, stable: -0.29 },
  { a: 'MLPH', b: 'MUC5AC', unstable: -0.25, stable: 0.34 },
];

const POS = [227, 66, 52]; // vermilion
const NEG = [124, 154, 186]; // cool grey-blue
const HOLD = 2600;
const MOVE = 1600;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Drives a 0..1 value that rests on each state and eases between them while visible. */
const useToggle = (ref: React.RefObject<Element | null>, onFrame: (p: number) => void) => {
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.2 });
  const [state, setState] = useState(0);
  const cb = useRef(onFrame);
  cb.current = onFrame;
  useEffect(() => {
    if (reduce || !inView) return;
    let raf = 0;
    let start = performance.now();
    const loop = (now: number) => {
      const cycle = 2 * (HOLD + MOVE);
      const t = (now - start) % cycle;
      let p: number;
      if (t < HOLD) p = 0;
      else if (t < HOLD + MOVE) p = ease((t - HOLD) / MOVE);
      else if (t < 2 * HOLD + MOVE) p = 1;
      else p = 1 - ease((t - 2 * HOLD - MOVE) / MOVE);
      cb.current(p);
      setState((s) => (p > 0.5 ? (s === 1 ? s : 1) : s === 0 ? s : 0));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce]);
  return state;
};

const rgb = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const Legend: React.FC<{ state: number }> = ({ state }) => (
  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs whitespace-nowrap">
    {['Stable', 'Unstable'].map((l, i) => (
      <span key={l} className={`inline-flex items-center gap-2 transition-colors duration-500 ${state === i ? 'text-paper' : 'text-faint'}`}>
        <span className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${state === i ? 'bg-accent' : 'bg-rule'}`} />
        {l} tumours
      </span>
    ))}
    <span className="sm:ml-auto inline-flex items-center gap-3 text-faint">
      <span className="inline-flex items-center gap-1.5"><span className="w-4 h-px" style={{ background: rgb(POS, 1) }} />r &gt; 0</span>
      <span className="inline-flex items-center gap-1.5"><span className="w-4 h-px" style={{ background: rgb(NEG, 1) }} />r &lt; 0</span>
    </span>
  </div>
);

/* ------------------------------------------------------------ Ring network */
export const RewiringRing: React.FC<{ className?: string }> = ({ className }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const R = 190;
  const C = 250;
  const { nodes, edges } = useMemo(() => {
    // Order chosen so each chord spans roughly a third of the ring.
    const order = ['WDR1', 'GNPDA2', 'MLPH', 'MAGI1', 'CYBRD1', 'RFC4', 'CST3', 'GGCT', 'TUBB', 'LILRB4', 'NID1', 'LAMC1', 'IFIT5', 'LILRB1', 'BCAT1', 'CPM', 'PAPLN', 'ANP32B', 'PSMD5', 'TRPC6', 'PARVG', 'OTULIN', 'PDXDC1', 'IST1', 'MUC5AC', 'RFC3', 'ICAM1', 'RPL35', 'TRIM29', 'RAPGEF1', 'DSTN', 'KLC4'];
    const all = order.map((name, i) => {
      const ang = -Math.PI / 2 + (i / order.length) * Math.PI * 2;
      return { name, ang, x: C + R * Math.cos(ang), y: C + R * Math.sin(ang) };
    });
    const at = Object.fromEntries(all.map((n) => [n.name, n]));
    const e = PAIRS.map((p) => {
      const A = at[p.a];
      const B = at[p.b];
      const mx = (A.x + B.x) / 2;
      const my = (A.y + B.y) / 2;
      const d = `M${A.x},${A.y} Q${C + (mx - C) * 0.25},${C + (my - C) * 0.25} ${B.x},${B.y}`;
      return { ...p, d };
    });
    return { nodes: all, edges: e };
  }, []);

  const paint = (p: number) => {
    edges.forEach((e, i) => {
      const el = paths.current[i];
      if (!el) return;
      const r = e.stable + (e.unstable - e.stable) * p;
      el.setAttribute('stroke', rgb(r >= 0 ? POS : NEG, Math.min(1, 0.15 + Math.abs(r) * 1.6)));
      el.setAttribute('stroke-width', String(0.4 + Math.abs(r) * 4.2));
    });
  };
  const state = useToggle(wrap, paint);
  useEffect(() => paint(0), []); // initial frame and reduced motion

  return (
    <div ref={wrap} className={className}>
      <svg viewBox="0 0 500 500" className="w-full" role="img" aria-label="Ring network of the top rewired protein pairs; edges change sign between stable and unstable tumours">
        <circle cx={C} cy={C} r={R} fill="none" stroke="#1f1f22" />
        {edges.map((e, i) => (
          <path key={i} ref={(el) => (paths.current[i] = el)} d={e.d} fill="none" strokeLinecap="round" />
        ))}
        {nodes.map((n) => {
          const right = Math.cos(n.ang) >= 0;
          const deg = (n.ang * 180) / Math.PI + (right ? 0 : 180);
          return (
            <g key={n.name}>
              <circle cx={n.x} cy={n.y} r={2.6} fill="#ebe8e2" />
              <text
                x={n.x + Math.cos(n.ang) * 9}
                y={n.y + Math.sin(n.ang) * 9}
                transform={`rotate(${deg} ${n.x + Math.cos(n.ang) * 9} ${n.y + Math.sin(n.ang) * 9})`}
                textAnchor={right ? 'start' : 'end'}
                dominantBaseline="middle"
                fill="#8c8982"
                fontSize="9"
                fontFamily="Inter Tight"
              >
                {n.name}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-4 px-2"><Legend state={state} /></div>
    </div>
  );
};

/* ---------------------------------------------------- Wide pair-shift band */
export const RewiringBand: React.FC<{ className?: string }> = ({ className }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const lines = useRef<(SVGLineElement | null)[]>([]);
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const W = narrow ? 420 : 1200;
  const rowH = narrow ? 20 : 14;
  const fs = narrow ? 9 : 10;
  const top = 18;
  const H = top + PAIRS.length * rowH + 30;
  const x = (r: number) => W / 2 + r * (W * (narrow ? 0.7 : 0.62));
  const paint = (p: number) => {
    PAIRS.forEach((e, i) => {
      const r = e.stable + (e.unstable - e.stable) * p;
      const d = dots.current[i];
      const l = lines.current[i];
      if (d) {
        d.setAttribute('cx', String(x(r)));
        d.setAttribute('fill', rgb(r >= 0 ? POS : NEG, 1));
      }
      if (l) l.setAttribute('x2', String(x(r)));
    });
  };
  const state = useToggle(wrap, paint);
  useEffect(() => paint(0), [narrow]);
  return (
    <div ref={wrap} className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Each protein pair's correlation moving between stable and unstable tumours; every pair crosses zero">
        <line x1={x(0)} x2={x(0)} y1={6} y2={H - 22} stroke="#3a3a3d" />
        {[-0.5, 0.5].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={6} y2={H - 22} stroke="#1f1f22" />
            <text x={x(t)} y={H - 6} fill="#5b5955" fontSize="11" textAnchor="middle" fontFamily="Inter Tight">
              {t > 0 ? '+0.5' : '−0.5'}
            </text>
          </g>
        ))}
        <text x={x(0)} y={H - 6} fill="#5b5955" fontSize="11" textAnchor="middle" fontFamily="Inter Tight">
          0
        </text>
        {PAIRS.map((e, i) => {
          const y = top + i * rowH;
          return (
            <g key={i}>
              <line x1={x(e.stable)} x2={x(e.unstable)} y1={y} y2={y} stroke="#2a2a2d" />
              <line ref={(el) => (lines.current[i] = el)} x1={x(e.stable)} x2={x(e.stable)} y1={y} y2={y} stroke="#ebe8e2" strokeOpacity={0.35} />
              <circle cx={x(e.stable)} cy={y} r={1.6} fill="#5b5955" />
              <circle ref={(el) => (dots.current[i] = el)} cx={x(e.stable)} cy={y} r={3.6} />
              {!narrow && (
                <text x={i % 2 ? W - 6 : 6} y={y + 3.5} fill="#5b5955" fontSize={fs} textAnchor={i % 2 ? 'end' : 'start'} fontFamily="Inter Tight">
                  {e.a} · {e.b}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-3"><Legend state={state} /></div>
    </div>
  );
};
