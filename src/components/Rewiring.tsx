import React, { useEffect, useRef, useState } from 'react';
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

// Chosen so each chord spans roughly a third of the ring.
const ORDER = ['WDR1', 'GNPDA2', 'MLPH', 'MAGI1', 'CYBRD1', 'RFC4', 'CST3', 'GGCT', 'TUBB', 'LILRB4', 'NID1', 'LAMC1', 'IFIT5', 'LILRB1', 'BCAT1', 'CPM', 'PAPLN', 'ANP32B', 'PSMD5', 'TRPC6', 'PARVG', 'OTULIN', 'PDXDC1', 'IST1', 'MUC5AC', 'RFC3', 'ICAM1', 'RPL35', 'TRIM29', 'RAPGEF1', 'DSTN', 'KLC4'];
const NODES = ORDER.map((name, i) => {
  const ang = -Math.PI / 2 + (i / ORDER.length) * Math.PI * 2;
  return { name, x: Math.cos(ang), y: Math.sin(ang), slant: Math.cos(ang) >= -1e-9 ? ang : ang - Math.PI };
});
const AT = Object.fromEntries(NODES.map((n) => [n.name, n]));
const MORPH = 1100;
const VIEW_ANGLE = 1.16;

type View = 'Flat' | '3D';

/** One drawing for both views: `open` runs from 0 (flat ring) to 1 (positive pairs arc up, negative pairs arc down). */
const Ring: React.FC<{ view: View; mix: React.RefObject<number> }> = ({ view, mix }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(view);
  const figure = useRef<ReturnType<typeof runFigure> | null>(null);

  useEffect(() => {
    let progress = target.current === '3D' ? 1 : 0;
    let last = 0;
    let seen: View = 'Flat';
    const fig = runFigure(ref.current!, { release: 'stay', drag: false, maxPitch: 0.6 }, ({ ctx, w, now, turn }) => {
      const want = target.current;
      if (turn) {
        const dt = Math.min(now - last, 40) / MORPH;
        last = now;
        progress = Math.max(0, Math.min(1, progress + (want === '3D' ? dt : -dt)));
        if (want !== seen) {
          seen = want;
          turn.setDrag(want === '3D');
          turn.unwind();
        }
        if (progress === 0) turn.reset();
      } else progress = want === '3D' ? 1 : 0;

      const open = progress * progress * progress * (progress * (progress * 6 - 15) + 10);
      const k = w / 500;
      const R = 190 - 25 * open;
      const a = -(turn?.yaw ?? 0) * open;
      const b = (VIEW_ANGLE - (turn?.pitch ?? 0)) * open;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const cb = Math.cos(b);
      const sb = Math.sin(b);
      const project = (x: number, y: number, z: number) => {
        const x1 = x * ca - y * sa;
        const y1 = x * sa + y * ca;
        const d = y1 * sb + z * cb;
        const s = 800 / (800 - d * open);
        return [(250 + x1 * s) * k, (250 + (y1 * cb - z * sb) * s) * k, d] as const;
      };
      const fade = (d: number) => 1 - open * 0.6 * Math.max(0, Math.min(1, 0.5 - d / (2 * R)));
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
      ctx.lineJoin = 'round';
      ctx.lineWidth = k;
      ctx.strokeStyle = open > 0.5 ? '#2b2b2e' : '#1f1f22';
      trace(96, (t) => [R * Math.cos(t * Math.PI * 2), R * Math.sin(t * Math.PI * 2), 0]);

      for (const p of PAIRS) {
        const r = p.stable + (p.unstable - p.stable) * mix.current;
        const A = AT[p.a];
        const B = AT[p.b];
        const lift = open * r * 340;
        const point = (t: number) => {
          const u = 1 - t;
          const m = (2 * u * t) / 8;
          return [R * (u * u * A.x + m * (A.x + B.x) + t * t * B.x), R * (u * u * A.y + m * (A.y + B.y) + t * t * B.y), 4 * u * t * lift] as const;
        };
        ctx.strokeStyle = rgb(r >= 0 ? POS : NEG, Math.min(1, 0.15 + Math.abs(r) * 1.6) * fade(project(...point(0.5))[2]));
        ctx.lineWidth = (0.4 + Math.abs(r) * 4.2) * k;
        trace(32, point);
      }

      ctx.font = `${Math.max(9 * k, open * 8, (9 + open) * k)}px "Inter Tight", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const n of NODES) {
        const q = project(n.x * R, n.y * R, 0);
        const alpha = fade(q[2]);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#ebe8e2';
        ctx.beginPath();
        ctx.arc(q[0], q[1], 2.6 * k, 0, Math.PI * 2);
        ctx.fill();
        const half = ctx.measureText(n.name).width / 2 / k;
        const reach = R + (9 + half) * (1 - open) + 24 * open;
        const t = project(n.x * reach, n.y * reach, 0);
        ctx.save();
        ctx.translate(t[0], t[1]);
        ctx.rotate(n.slant * (1 - open));
        ctx.fillStyle = '#8c8982';
        ctx.fillText(n.name, 0, 0);
        ctx.restore();
        ctx.globalAlpha = 1;
      }
    });
    figure.current = fig;
    return fig.stop;
  }, [mix]);

  useEffect(() => {
    target.current = view;
    figure.current?.still();
  }, [view]);

  return (
    <canvas
      ref={ref}
      className="block w-full aspect-square"
      role="img"
      aria-label="Ring network of the top rewired protein pairs; edges change sign between stable and unstable tumors"
    />
  );
};

export const RewiringRing: React.FC<{ className?: string }> = ({ className }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const mix = useRef(0);
  const [view, setView] = useState<View>('Flat');
  const state = useToggle(wrap, (p) => {
    mix.current = p;
  });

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
      <Ring view={view} mix={mix} />
      <div className="mt-4 px-2"><Legend state={state} /></div>
    </div>
  );
};
