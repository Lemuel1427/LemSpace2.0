import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { runFigure } from '../lib/turn';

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

const POS = [227, 66, 52];
const NEG = [124, 154, 186];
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
        <span className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${state === i ? 'bg-paper' : 'bg-rule'}`} />
        {l} tumors
      </span>
    ))}
    <span className="sm:ml-auto inline-flex items-center gap-3 text-faint">
      <span className="inline-flex items-center gap-1.5"><span className="w-4 h-px" style={{ background: rgb(POS, 1) }} />r &gt; 0</span>
      <span className="inline-flex items-center gap-1.5"><span className="w-4 h-px" style={{ background: rgb(NEG, 1) }} />r &lt; 0</span>
    </span>
  </div>
);

type Node = { name: string; ang: number };

const Ring3D: React.FC<{ nodes: Node[]; mix: React.RefObject<number> }> = ({ nodes, mix }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const R = 170;
    const at = Object.fromEntries(nodes.map((n) => [n.name, [R * Math.cos(n.ang), R * Math.sin(n.ang)]]));
    let start = 0;
    const fig = runFigure(ref.current!, { release: 'stay', maxPitch: 0.6 }, ({ ctx, w, now, turn }) => {
      if (!start) start = now;
      // Opens from the flat view, then holds still until dragged.
      const open = turn ? ease(Math.min(1, (now - start) / 900)) : 1;
      const k = w / 500;
      const a = -(turn?.yaw ?? 0);
      const b = open * (0.68 - (turn?.pitch ?? 0));
      const project = (x: number, y: number, z: number) => {
        const x1 = x * Math.cos(a) - y * Math.sin(a);
        const y1 = x * Math.sin(a) + y * Math.cos(a);
        const d = y1 * Math.sin(b) + z * Math.cos(b);
        const s = 700 / (700 - d);
        return [(250 + x1 * s) * k, (250 + open * 20 + (y1 * Math.cos(b) - z * Math.sin(b)) * s) * k, d] as const;
      };
      const trace = (n: number, point: (t: number) => readonly [number, number, number]) => {
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = project(...point(i / n));
          if (i) ctx.lineTo(q[0], q[1]);
          else ctx.moveTo(q[0], q[1]);
        }
        ctx.stroke();
      };
      ctx.lineCap = 'round';
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#2b2b2e';
      trace(72, (t) => [R * Math.cos(t * Math.PI * 2), R * Math.sin(t * Math.PI * 2), 0]);
      for (const p of PAIRS) {
        const r = p.stable + (p.unstable - p.stable) * mix.current;
        const [ax, ay] = at[p.a];
        const [bx, by] = at[p.b];
        const lift = open * Math.abs(r) * 260;
        ctx.strokeStyle = rgb(r >= 0 ? POS : NEG, Math.min(1, 0.15 + Math.abs(r) * 1.6));
        ctx.lineWidth = (0.4 + Math.abs(r) * 4.2) * k;
        trace(24, (t) => {
          const u = 1 - t;
          const m = (2 * u * t) / 8;
          return [u * u * ax + m * (ax + bx) + t * t * bx, u * u * ay + m * (ay + by) + t * t * by, 4 * u * t * lift];
        });
      }
      ctx.font = `${Math.max(8, 10 * k)}px "Inter Tight", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const n of nodes) {
        const [x, y] = at[n.name];
        const q = project(x, y, 0);
        const t = project(x * 1.14, y * 1.14, 0);
        ctx.fillStyle = '#ebe8e2';
        ctx.beginPath();
        ctx.arc(q[0], q[1], 2.4 * k, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.75 + (0.25 * q[2]) / R;
        ctx.fillStyle = '#8c8982';
        ctx.fillText(n.name, t[0], t[1]);
        ctx.globalAlpha = 1;
      }
    });
    return fig.stop;
  }, [nodes, mix]);
  return <canvas ref={ref} className="block w-full aspect-square" role="img" aria-label="3D ring network of the top rewired protein pairs; taller arcs are stronger correlations" />;
};

export const RewiringRing: React.FC<{ className?: string }> = ({ className }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const mix = useRef(0);
  const [view, setView] = useState<'Flat' | '3D'>('Flat');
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
    mix.current = p;
    edges.forEach((e, i) => {
      const el = paths.current[i];
      if (!el) return;
      const r = e.stable + (e.unstable - e.stable) * p;
      el.setAttribute('stroke', rgb(r >= 0 ? POS : NEG, Math.min(1, 0.15 + Math.abs(r) * 1.6)));
      el.setAttribute('stroke-width', String(0.4 + Math.abs(r) * 4.2));
    });
  };
  const state = useToggle(wrap, paint);
  useEffect(() => paint(mix.current), [view]);

  return (
    <div ref={wrap} className={className}>
      <div role="group" aria-label="Network view" className="flex justify-end gap-4 px-2 text-xs">
        {(['Flat', '3D'] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            aria-pressed={view === v}
            className={`py-1 border-b cursor-pointer transition-colors ${view === v ? 'text-paper border-accent' : 'text-faint border-transparent hover:text-paper'}`}
          >
            {v}
          </button>
        ))}
      </div>
      {view === '3D' ? <Ring3D nodes={nodes} mix={mix} /> : <svg viewBox="0 0 500 500" className="w-full" role="img" aria-label="Ring network of the top rewired protein pairs; edges change sign between stable and unstable tumors">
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
      </svg>}
      <div className="mt-4 px-2"><Legend state={state} /></div>
    </div>
  );
};
