import React, { useEffect, useRef, useState } from 'react';
import { runFigure } from '../lib/turn';

type V3 = [number, number, number];
type Share = { sheet: number; helix: number };

/** Secondary structure (%) from FTIR Amide I deconvolution, native protein then liprotide; Tables 3 and 4 of the paper. */
const DATA: Record<string, [Share, Share]> = {
  'Mung bean albumin': [{ sheet: 44.41, helix: 17.46 }, { sheet: 37.91, helix: 19.09 }],
  'Mung bean globulin': [{ sheet: 43.59, helix: 17.99 }, { sheet: 38.97, helix: 21.33 }],
  'Soybean albumin': [{ sheet: 29.47, helix: 18.9 }, { sheet: 29.17, helix: 14.41 }],
  'Soybean globulin': [{ sheet: 28.87, helix: 11.5 }, { sheet: 38.35, helix: 7.49 }],
};
const BEANS = ['Mung bean', 'Soybean'];
const FRACTIONS = ['Albumin', 'Globulin'];

const PAPER = [235, 232, 226];
const RED = [227, 66, 52];
const BLUE = [124, 154, 186];
const GREY = [140, 137, 130];
const PANEL = [18, 18, 20];

const WAIT = 1500;
const FORM = 5200;
const HOLD = 4200;
const FADE = 600;
const CYCLE = WAIT + FORM + HOLD;

const clamp = (t: number) => Math.max(0, Math.min(1, t));
const smooth = (t: number) => {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const n = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / n, a[1] / n, a[2] / n];
};
const noise = (i: number) => {
  const s = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};

// Each chain is three strands and a helix joined by loops. Strand and helix lengths follow the data.
const CHAINS = [[-0.75, -0.55, 0.36], [0.78, -0.5, 0.2], [-0.5, 0.72, 0.3], [0.45, 0.62, -0.64]].map((d, c) => {
  const dir = unit(d as V3);
  const side = unit(cross(dir, unit([noise(c + 3), noise(c + 8), noise(c + 15)])));
  const out = unit([dir[0] * 0.5 + noise(c + 31) * 0.6, dir[1] * 0.5 + noise(c + 37) * 0.6, 0.8]);
  const along = unit(cross(out, unit([noise(c + 41), noise(c + 47), 0.2])));
  return { dir, side, up: cross(side, dir), out, along, across: cross(out, along) };
});
const LANES = [
  { kind: 'sheet', y: -15, z: 0 },
  { kind: 'sheet', y: -5, z: 1 },
  { kind: 'helix', y: 18, z: 9 },
  { kind: 'sheet', y: 5, z: 0 },
] as const;

type Step = { kind: 'sheet' | 'helix' | 'coil'; s: number; at: V3 };

/** The chain in its own frame: x along the strands, y across them, z outward. */
const fold = (share: Share): Step[] => {
  const half = { sheet: 4 + share.sheet * 0.5, helix: 5 + share.helix * 0.95 };
  const steps: Step[] = [];
  const loop = (a: V3, b: V3, push: number, n: number) => {
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const bow = Math.sin(t * Math.PI);
      const p = lerp(a, b, t * t * (3 - 2 * t));
      steps.push({ kind: 'coil', s: t, at: [p[0] + push * bow, p[1], p[2] + 3 * Math.sin(t * Math.PI * 2)] });
    }
  };
  LANES.forEach((lane, j) => {
    const sign = j % 2 ? -1 : 1;
    const L = half[lane.kind];
    const n = lane.kind === 'helix' ? 84 : 22;
    const start: V3 = [-sign * L, lane.y, lane.z];
    if (j) loop(steps[steps.length - 1].at, start, -sign * 11, 14);
    else loop([-L - 13, -27, 8], start, -6, 12);
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      steps.push({ kind: lane.kind, s, at: [sign * L * (2 * s - 1), lane.y + 1.5 * Math.sin(s * 3), lane.z + 2.5 * Math.cos(s * 4 + j)] });
    }
  });
  const end = steps[steps.length - 1].at;
  loop(end, [end[0] - 22, 27, -5], -9, 14);
  return steps;
};

const OLEATES = Array.from({ length: 46 }, (_, i) => {
  const z = 1 - (2 * i + 1) / 46;
  const ring = Math.sqrt(1 - z * z);
  const out: V3 = [ring * Math.cos(i * 2.39996), z, ring * Math.sin(i * 2.39996)];
  const bend = unit(cross(out, [noise(i), noise(i + 60), noise(i + 120)]));
  const axis = unit([noise(i + 200), noise(i + 260), noise(i + 320)]);
  const kink = unit(cross(axis, [noise(i + 20), 1, noise(i + 90)]));
  const at: V3 = [noise(i + 400) * 112, noise(i + 460) * 104, noise(i + 520) * 80];
  const points = [0, 1, 2, 3, 4];
  return {
    phase: i * 0.7,
    delay: (noise(i + 600) + 1) * 0.09,
    free: points.map((k): V3 => {
      const s = (k - 2) * 8;
      const b = (2 - Math.abs(k - 2)) * 3.4;
      return [at[0] + axis[0] * s + kink[0] * b, at[1] + axis[1] * s + kink[1] * b, at[2] + axis[2] * s + kink[2] * b];
    }),
    bound: points.map((k): V3 => {
      const r = 46 - k * 8;
      const b = (2 - Math.abs(k - 2)) * 3.2;
      return [out[0] * r + bend[0] * b, out[1] * r + bend[1] * b, out[2] * r + bend[2] * b];
    }),
  };
});

type Piece = { z: number; pts: V3[]; color: number[]; width: number; alpha: number };

export const LiprotideFormation: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const bars = useRef<Record<string, HTMLSpanElement | null>>({});
  const stage = useRef<HTMLParagraphElement>(null);
  const [bean, setBean] = useState(BEANS[0]);
  const [fraction, setFraction] = useState(FRACTIONS[0]);
  const pair = DATA[`${bean} ${fraction.toLowerCase()}`];
  const data = useRef(pair);
  const figure = useRef<ReturnType<typeof runFigure> | null>(null);

  useEffect(() => {
    let clock = 0;
    let last = 0;
    const shown: Share = { ...data.current[0] };
    const fig = runFigure(ref.current!, { release: 'stay', drag: false }, ({ ctx, w, h, now, turn }) => {
      const dt = Math.min(now - last, 40);
      last = now;
      if (turn) clock += dt;
      const t = turn ? clock % CYCLE : WAIT + FORM;
      const f = clamp((t - WAIT) / FORM);
      const gather = (delay: number) => smooth((f - delay) / 0.5);
      const wrap = (c: number) => smooth((f - 0.34 - c * 0.05) / 0.5);
      const mixed = smooth((f - 0.36) / 0.56);
      const seen = turn ? Math.min(clamp(t / FADE), clamp((CYCLE - t) / FADE)) : 1;

      const [from, to] = data.current;
      const ease = turn ? 1 - Math.exp(-dt / 160) : 1;
      for (const k of ['sheet', 'helix'] as const) {
        const aim = from[k] + (to[k] - from[k]) * mixed;
        shown[k] += (aim - shown[k]) * ease;
        const bar = bars.current[k];
        if (bar) bar.style.transform = `scaleX(${shown[k] / 50})`;
      }
      if (stage.current) {
        const text = f < 0.05 ? 'Native protein and oleic acid' : f < 0.95 ? 'Oleic acid gathers, protein wraps around it' : 'Liprotide';
        if (stage.current.textContent !== text) stage.current.textContent = text;
      }

      const yaw = turn ? clock * 0.00016 : 0.5;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const scale = Math.min(w / 268, h / 262) * (1 + 0.32 * mixed);
      const view = (p: V3): V3 => {
        const x = p[0] * cy + p[2] * sy;
        const z = p[2] * cy - p[0] * sy;
        const y = p[1] * 0.96 + z * 0.28;
        const d = z * 0.96 - p[1] * 0.28;
        const s = (scale * 460) / (460 - d);
        return [w / 2 + x * s, h / 2 + y * s, d];
      };
      const pieces: Piece[] = [];
      // One point is a dot, two a line, four a filled ribbon face.
      const add = (pts: V3[], color: number[], width: number, alpha: number) => {
        const z = pts.reduce((sum, p) => sum + p[2], 0) / pts.length;
        pieces.push({ z, pts, color, width: width * scale, alpha: alpha * (0.38 + 0.62 * clamp(0.5 + z / 125)) });
      };

      for (const o of OLEATES) {
        const g = gather(o.delay);
        const drift = (1 - g) * 5;
        const s = clock / 1000;
        const pts = o.free.map((p, k) => {
          const q = lerp(p, o.bound[k], g);
          return view([q[0] + drift * Math.sin(s * 0.9 + o.phase), q[1] + drift * Math.cos(s * 0.7 + o.phase * 2), q[2]]);
        });
        for (let k = 1; k < pts.length; k++) add([pts[k - 1], pts[k]], BLUE, 2.4, 0.8);
        add([pts[0]], BLUE, 5.4, 1);
      }

      const steps = fold(shown);
      CHAINS.forEach((chain, c) => {
        const g = wrap(c);
        const { dir, side, up, out, along, across } = chain;
        const base = steps.map(({ at: [x, y, z] }) => {
          const free = [0, 1, 2].map((k) => dir[k] * 96 + along[k] * x + across[k] * y + out[k] * z) as V3;
          const v = unit([0, 1, 2].map((k) => dir[k] + (side[k] * x * 1.5 + up[k] * y * 2.1) / 62) as V3);
          const r = 60 + z * 0.7;
          return lerp(free, [v[0] * r, v[1] * r, v[2] * r], g);
        });
        let prev: { p: V3; l: V3; r: V3 } | null = null;
        steps.forEach((step, i) => {
          const p = base[i];
          const next = base[Math.min(base.length - 1, i + 1)];
          const back = base[Math.max(0, i - 1)];
          const tangent = unit([next[0] - back[0], next[1] - back[1], next[2] - back[2]]);
          const away = lerp(out, unit(p), g);
          const b = unit(cross(tangent, away));
          const n = cross(b, tangent);
          const half = step.kind !== 'sheet' ? 0 : step.s < 0.68 ? 3.1 : 5.8 * (1 - (step.s - 0.68) / 0.32);
          const turns = step.s * Math.PI * 2 * (1 + shown.helix / 5.5);
          const r = step.kind === 'helix' ? 5 * clamp(Math.min(step.s, 1 - step.s) * 10) : 0;
          const here = {
            p: view([0, 1, 2].map((k) => p[k] + r * (Math.cos(turns) * n[k] + Math.sin(turns) * b[k])) as V3),
            l: view([0, 1, 2].map((k) => p[k] + half * b[k]) as V3),
            r: view([0, 1, 2].map((k) => p[k] - half * b[k]) as V3),
          };
          if (prev) {
            if (step.kind === 'sheet') add([prev.l, here.l, here.r, prev.r], PAPER, 1, 0.95);
            else add([prev.p, here.p], step.kind === 'helix' ? RED : GREY, step.kind === 'helix' ? 2.8 : 1.5, step.kind === 'helix' ? 1 : 0.9);
          }
          prev = here;
        });
      });

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      pieces.sort((a, b) => a.z - b.z);
      for (const { pts, color, width, alpha } of pieces) {
        // Mixed with the panel color instead of drawn see-through, so overlapping joints stay even.
        const a = alpha * seen;
        ctx.fillStyle = ctx.strokeStyle = `rgb(${color.map((v, i) => Math.round(PANEL[i] + (v - PANEL[i]) * a)).join(',')})`;
        ctx.lineWidth = width;
        ctx.beginPath();
        if (pts.length === 1) ctx.arc(pts[0][0], pts[0][1], width / 2, 0, Math.PI * 2);
        else pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        if (pts.length !== 2) ctx.fill();
        if (pts.length !== 1) ctx.stroke();
      }
    });
    figure.current = fig;
    return fig.stop;
  }, []);

  useEffect(() => {
    data.current = pair;
    figure.current?.still();
  }, [pair]);

  const choice = (label: string, options: string[], value: string, set: (v: string) => void) => (
    <div role="group" aria-label={label} className="flex gap-4">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => set(o)}
          aria-pressed={value === o}
          className={`py-1 border-b cursor-pointer transition-colors ${value === o ? 'text-paper border-accent' : 'text-faint border-transparent hover:text-paper'}`}
        >
          {o}
        </button>
      ))}
    </div>
  );

  return (
    <div className="h-full flex flex-col text-xs">
      <div className="flex justify-between gap-4">
        {choice('Bean', BEANS, bean, setBean)}
        {choice('Protein fraction', FRACTIONS, fraction, setFraction)}
      </div>
      <div className="relative flex-1 min-h-0 my-2">
        <canvas
          ref={ref}
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Schematic of the hypothesized liprotide formation: oleic acid gathers into a core and protein chains wrap around it"
        />
      </div>
      <div className="flex justify-between gap-4 text-muted">
        <p ref={stage}>Native protein and oleic acid</p>
        <p className="text-accent whitespace-nowrap">Hypothesized</p>
      </div>
      <div className="mt-3 pt-3 border-t border-rule space-y-2">
        {([['sheet', '\u03b2-sheet', 'bg-paper'], ['helix', '\u03b1-helix', 'bg-accent']] as const).map(([k, name, fill]) => (
          <div key={k} className="grid grid-cols-[3.4rem_1fr_6.6rem] items-center gap-3">
            <span className="text-muted">{name}</span>
            <span className="relative h-1.5 bg-rule">
              <span ref={(el) => { bars.current[k] = el; }} className={`absolute inset-0 origin-left ${fill}`} style={{ transform: `scaleX(${pair[0][k] / 50})` }} />
              <span className="absolute -top-1 -bottom-1 w-px bg-muted" style={{ left: `${pair[0][k] * 2}%` }} />
            </span>
            <span className="text-right tabular-nums">
              <span className="text-muted">{pair[0][k].toFixed(1)}</span> &rarr; {pair[1][k].toFixed(1)}%
            </span>
          </div>
        ))}
        <p className="flex flex-wrap justify-between gap-x-4 text-faint">
          <span>Native protein &rarr; liprotide</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-0.5" style={{ background: `rgb(${BLUE.join(',')})` }} />
            oleic acid
          </span>
        </p>
      </div>
    </div>
  );
};
