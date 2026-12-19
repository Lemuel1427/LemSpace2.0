import React, { useEffect, useRef } from 'react';
import { runFigure } from '../lib/turn';

type V3 = [number, number, number];
type Share = { sheet: number; helix: number };
type Trace = { kind: string; pts: V3[] };

/** Secondary structure (%) from FTIR Amide I deconvolution, native protein then liprotide; Tables 3 and 4 of the paper. */
const DATA: { name: string; native: Share; bound: Share }[] = [
  { name: 'Mung bean albumin', native: { sheet: 44.41, helix: 17.46 }, bound: { sheet: 37.91, helix: 19.09 } },
  { name: 'Soybean albumin', native: { sheet: 29.47, helix: 18.9 }, bound: { sheet: 29.17, helix: 14.41 } },
  { name: 'Mung bean globulin', native: { sheet: 43.59, helix: 17.99 }, bound: { sheet: 38.97, helix: 21.33 } },
  { name: 'Soybean globulin', native: { sheet: 28.87, helix: 11.5 }, bound: { sheet: 38.35, helix: 7.49 } },
];
const ROWS = [
  { key: 'sheet', label: 'β-sheet', fill: 'bg-paper' },
  { key: 'helix', label: 'α-helix', fill: 'bg-accent' },
] as const;

const PAPER = [235, 232, 226];
const RED = [227, 66, 52];
const BLUE = [124, 154, 186];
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

// Distances are in angstroms. The flat face of each protein ends up against the core.
const DOCK = 37;
const PROTEINS = [
  { free: [-84, -26, 12], dock: [-0.8, -0.5, 0.34] },
  { free: [82, -30, -8], dock: [0.74, -0.58, -0.34] },
  { free: [-58, 36, -22], dock: [-0.42, 0.68, -0.6] },
  { free: [72, 34, 20], dock: [0.52, 0.5, 0.69] },
].map(({ free, dock }, i) => {
  const out = unit(dock as V3);
  const u = unit(cross(out, [noise(i + 5), 1, noise(i + 9)]));
  return { free: free as V3, out, u, v: cross(out, u), spin: 1.6 + noise(i + 2) * 0.6, tip: 1.1 + noise(i + 7) * 0.5 };
});

const COUNT = 46;
const OLEATES = Array.from({ length: COUNT }, (_, i) => {
  const z = 1 - (2 * i + 1) / COUNT;
  const ring = Math.sqrt(1 - z * z);
  const out: V3 = [ring * Math.cos(i * 2.39996), z, ring * Math.sin(i * 2.39996)];
  const bend = unit(cross(out, [noise(i), noise(i + 60), noise(i + 120)]));
  const axis = unit([noise(i + 200), noise(i + 260), noise(i + 320)]);
  const kink = unit(cross(axis, [noise(i + 20), 1, noise(i + 90)]));
  const at: V3 = [noise(i + 400) * 98, noise(i + 460) * 46, noise(i + 520) * 45];
  const chain = [0, 1, 2, 3, 4];
  return {
    phase: i * 0.7,
    delay: (noise(i + 600) + 1) * 0.09,
    free: chain.map((k): V3 => {
      const s = (k - 2) * 4;
      const b = (2 - Math.abs(k - 2)) * 1.7;
      return [at[0] + axis[0] * s + kink[0] * b, at[1] + axis[1] * s + kink[1] * b, at[2] + axis[2] * s + kink[2] * b];
    }),
    bound: chain.map((k): V3 => {
      const r = 21 - k * 4;
      const b = (2 - Math.abs(k - 2)) * 1.6;
      return [out[0] * r + bend[0] * b, out[1] * r + bend[1] * b, out[2] * r + bend[2] * b];
    }),
  };
});

type Piece = { z: number; a: V3; b?: V3; color: number[] };

export const LiprotideFormation: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const before = useRef<HTMLSpanElement>(null);
  const after = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let trace: Trace = { kind: '', pts: [] };
    let clock = 0;
    let last = 0;
    let change = 0;
    let gone = false;
    const figure = runFigure(ref.current!, { release: 'stay', drag: false }, ({ ctx, w, h, now, turn }) => {
      const dt = Math.min(now - last, 40);
      last = now;
      if (turn && trace.pts.length) clock += dt;
      const t = turn ? clock % CYCLE : WAIT + FORM;
      const f = clamp((t - WAIT) / FORM);
      const formed = smooth((f - 0.36) / 0.56);
      const seen = turn ? Math.min(clamp(t / FADE), clamp((CYCLE - t) / FADE)) : 1;

      change += (formed - change) * (turn ? 1 - Math.exp(-dt / 160) : 1);
      DATA.forEach(({ native, bound }, i) =>
        ROWS.forEach(({ key }, j) => {
          const bar = bars.current[i * 2 + j];
          if (bar) bar.style.transform = `scaleX(${(native[key] + (bound[key] - native[key]) * change) / 100})`;
        }),
      );

      if (before.current) before.current.style.opacity = String(clamp(1 - formed * 2.5) * seen);
      if (after.current) after.current.style.opacity = String(clamp(formed * 2.5 - 1.5) * seen);

      const spun = Math.max(0, t - WAIT - FORM * 0.4);
      const yaw = turn ? (0.00008 * spun * spun) / (spun + 900) : 0.4;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const wide = Math.min(w / 222, h / 124);
      const close = Math.min(w / 124, h / 124);
      const scale = wide + (close - wide) * formed;
      const view = (p: V3): V3 => {
        const x = p[0] * cy + p[2] * sy;
        const z = p[2] * cy - p[0] * sy;
        const s = (scale * 260) / (260 - z);
        return [w / 2 + x * s, h / 2 + p[1] * s, z];
      };
      const pieces: Piece[] = [];
      const line = (pts: V3[], color: (i: number) => number[]) => {
        for (let i = 1; i < pts.length; i++) pieces.push({ z: (pts[i - 1][2] + pts[i][2]) / 2, a: pts[i - 1], b: pts[i], color: color(i) });
      };

      const s = clock / 1000;
      for (const o of OLEATES) {
        const g = smooth((f - o.delay) / 0.5);
        const drift = (1 - g) * 2.5;
        const pts = o.free.map((p, k) => {
          const q = lerp(p, o.bound[k], g);
          return view([q[0] + drift * Math.sin(s * 0.9 + o.phase), q[1] + drift * Math.cos(s * 0.7 + o.phase * 2), q[2]]);
        });
        line(pts, () => BLUE);
        pieces.push({ z: pts[0][2], a: pts[0], color: BLUE });
      }

      PROTEINS.forEach(({ free, out, u, v, spin, tip }, c) => {
        const g = smooth((f - 0.34 - c * 0.05) / 0.5);
        const at = lerp(free, [out[0] * DOCK, out[1] * DOCK, out[2] * DOCK], g);
        const loose = 1 - g;
        const cs = Math.cos(loose * (spin + t * 0.0001));
        const sn = Math.sin(loose * (spin + t * 0.0001));
        const ct = Math.cos(loose * tip);
        const st = Math.sin(loose * tip);
        const pts = trace.pts.map(([x, y, z]) => {
          const x1 = x * cs - y * sn;
          const y1 = x * sn + y * cs;
          const y2 = y1 * ct - z * st;
          const z2 = y1 * st + z * ct;
          return view([0, 1, 2].map((k) => at[k] + u[k] * x1 + v[k] * y2 + out[k] * z2) as V3);
        });
        line(pts, (i) => (trace.kind[i] === 'H' && trace.kind[i - 1] === 'H' ? RED : PAPER));
      });

      ctx.lineCap = 'round';
      pieces.sort((a, b) => a.z - b.z);
      for (const { z, a, b, color } of pieces) {
        // Mixed with the panel color instead of drawn see-through, so overlapping joints stay even.
        const depth = clamp(0.5 + z / 100);
        const alpha = (0.2 + depth * 0.65) * seen;
        ctx.fillStyle = ctx.strokeStyle = `rgb(${color.map((v, i) => Math.round(PANEL[i] + (v - PANEL[i]) * alpha)).join(',')})`;
        ctx.lineWidth = 0.6 + depth * 0.8;
        ctx.beginPath();
        if (b) {
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
          ctx.stroke();
        } else {
          ctx.arc(a[0], a[1], 1 + depth * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
    fetch(`${import.meta.env.BASE_URL}data/albumin_3lp9_ca.json`)
      .then((r) => r.json())
      .then((data: Trace) => {
        if (gone) return;
        trace = data;
        figure.still();
      });
    return () => {
      gone = true;
      figure.stop();
    };
  }, []);

  return (
    <div className="h-full flex flex-col text-xs">
      <p className="text-accent">Hypothetical schematic</p>
      <div className="relative flex-1 min-h-0 my-3">
        <canvas
          ref={ref}
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Schematic of a hypothetical liprotide assembly: oleic acid gathers into a core and albumin molecules surround it"
        />
      </div>
      <p className="relative mb-3 text-muted">
        <span ref={before}>Native proteins and oleic acid (blue)</span>
        <span ref={after} className="absolute left-0 top-0 opacity-0">Liprotide</span>
      </p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-rule">
        {DATA.map(({ name, native }, i) => (
          <div key={name}>
            <p className="mb-1.5 text-muted">{name}</p>
            {ROWS.map(({ key, label, fill }, j) => (
              <div key={key} className="flex items-center gap-2.5 text-faint leading-5">
                <span className="w-11 shrink-0">{label}</span>
                <span className="relative flex-1 h-0.5 bg-rule">
                  <span
                    ref={(el) => { bars.current[i * 2 + j] = el; }}
                    className={`absolute inset-0 origin-left ${fill}`}
                    style={{ transform: `scaleX(${native[key] / 100})` }}
                  />
                  <span className="absolute -top-1 -bottom-1 w-px bg-muted" style={{ left: `${native[key]}%` }} />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
