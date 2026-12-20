import React, { useEffect, useRef } from 'react';
import { runFigure } from '../lib/turn';

type V3 = [number, number, number];

const N = 15;
const STEPS = 64;
const X0 = 52;
const X1 = 440;
const TOP = 105;
const CORNER = 383;
const VIEW = 600;
const PIVOT: V3 = [246, 263, 103];
const INK = [11, 11, 12];
const BONE = [189, 181, 171];
const ROSE = [201, 167, 156];
const RED = [227, 66, 52];

/**
 * The logo is an oblique drawing of a wall on a floor. These depths are the ones that make its
 * three axes perpendicular, so the resting view matches the flat logo and any turn stays rigid.
 */
const depth = (x: number, y: number, d: number) => {
  const a = (x - 145 + 93 * d) / 295;
  const v = (y - 45 - 43 * a - 60 * d) / (295 + 60 * d);
  return a * 100 + d * 232 - v * 127;
};
const UP: V3 = [0, 0.9185, -0.3954];

const FT: V3 = [52, 105, 232];
const BT: V3 = [145, 45, 0];
const BB: V3 = [145, 340, -127];
const RB: V3 = [440, 383, -27];
const RF: V3 = [350, 460, 205];
const FB: V3 = [52, 460, 105];
const FRAME = [FT, BT, BB, RB, RF, FB, FT];

const ridge = (i: number, wave: number): V3[] => {
  const t = i / (N - 1);
  const yStart = TOP + t * 335;
  const knee = 150 + t * 6;
  const bump = (1 - t) * (112 + 14 * wave) + 6;
  const center = 282 + 10 * wave * (1 - t);
  const raw = (x: number) => {
    const drop = (yStart - CORNER) / (1 + Math.exp((x - knee) / 20));
    const hill = bump * Math.exp(-(((x - center) / 44) ** 2));
    return CORNER + drop - hill * (x > knee - 30 ? 1 : 0.3);
  };
  // Pin every line to the frame: start on the left edge, end in the right corner.
  const c0 = yStart - raw(X0);
  const c1 = CORNER - raw(X1);
  return Array.from({ length: STEPS + 1 }, (_, k) => {
    const x = X0 + ((X1 - X0) * k) / STEPS;
    const y = Math.min(455, raw(x) + c0 * Math.exp(-(x - X0) / 24) + c1 * Math.exp(-(X1 - x) / 24));
    const edge = Math.exp(-(x - X0) / 45);
    return [x, y, depth(x, y, edge + (1 - edge) * t * (1 - k / STEPS) * 0.9)];
  });
};

const DOTS = [0, 1, 2, 3].flatMap((r) =>
  [0, 1, 2, 3, 4, 5]
    .filter((c) => !(r === 0 && c === 0) && !(r === 3 && (c === 0 || c > 2)))
    .map((c) => {
      const x = 236 + c * 27;
      const y = 122 + r * 27;
      return { p: [x, y, depth(x, y, 0)] as V3, k: r * 6 + c };
    }),
);

const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, t)));
const tint = (x: number) => (x < 227 ? mix(BONE, ROSE, (x - 60) / 167) : mix(ROSE, RED, (x - 227) / 112));
const css = (c: number[], a: number) => `rgb(${mix(INK, c, a).map(Math.round).join(',')})`;
const ease = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 4);

export const LogoMark: React.FC<{ className?: string }> = ({ className }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let start = 0;
    const fig = runFigure(ref.current!, { release: 'home', drag: false, lean: [0.2, 0.12] }, ({ ctx, w, now, turn }) => {
      if (!start) start = now;
      const s = turn ? (now - start) / 1000 : Infinity;
      const yaw = turn ? turn.yaw + 0.07 * Math.sin(s * 0.5) : 0;
      const pitch = turn ? turn.pitch : 0;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const k = w / VIEW;
      const project = (p: V3): V3 => {
        const x = p[0] - PIVOT[0];
        const y = p[1] - PIVOT[1];
        const z = p[2] - PIVOT[2];
        const along = (UP[1] * y + UP[2] * z) * (1 - cy);
        const x1 = x * cy + (UP[1] * z - UP[2] * y) * sy;
        const y1 = y * cy + UP[2] * x * sy + UP[1] * along;
        const z1 = z * cy - UP[1] * x * sy + UP[2] * along;
        return [(x1 + VIEW / 2) * k, (y1 * cp + z1 * sp + VIEW / 2) * k, z1 * cp - y1 * sp];
      };
      const near = (z: number) => Math.max(0.55, Math.min(1, 0.9 + z / 800));
      const line = (a: V3, b: V3) => {
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      };

      ctx.lineCap = 'round';
      const slab = ease((s - 0.6) / 1.2);
      for (const face of [[FT, BT, BB, FB], [BB, RB, RF, FB]]) {
        const pts = face.map(project);
        const g = ctx.createLinearGradient(0, 80 * k, 0, 500 * k);
        g.addColorStop(0, `rgba(235,232,226,${0.16 * slab})`);
        g.addColorStop(1, `rgba(235,232,226,${0.02 * slab})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.fill();
      }

      for (const d of DOTS) {
        const p = project(d.p);
        const phase = ((d.k * 7) % 11) * 0.18;
        const a = turn ? ease((s - 1.4) / 0.8) * (0.58 - 0.32 * Math.cos(((s - phase) / 3.2) * Math.PI * 2)) : 0.8;
        ctx.fillStyle = css(RED, a);
        ctx.beginPath();
        ctx.arc(p[0], p[1], 2.2 * k, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineWidth = 1.3 * k;
      for (let i = 0; i < N; i++) {
        const pts = ridge(i, turn ? Math.sin(s * 0.9 - i * 0.35) : 0);
        const shown = Math.round(STEPS * ease((s - 0.4 - i * 0.06) / 1.6));
        const strength = 0.55 + 0.45 * (1 - i / (N - 1));
        let prev = project(pts[0]);
        for (let j = 1; j <= shown; j++) {
          const next = project(pts[j]);
          ctx.strokeStyle = css(tint(pts[j][0]), strength * near(next[2]));
          line(prev, next);
          prev = next;
        }
      }

      ctx.lineWidth = 3.2 * k;
      const drawn = (FRAME.length - 1) * ease(s / 1.8);
      for (let i = 0; i < drawn; i++) {
        const a = FRAME[i];
        const b = FRAME[i + 1];
        const part = Math.min(1, drawn - i);
        const at = (t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
        for (let j = 0; j < 12; j++) {
          const q = at((part * (j + 1)) / 12);
          const p1 = project(q);
          ctx.strokeStyle = css(mix(BONE, RED, (q[0] - 265) / 175), near(p1[2]));
          line(project(at((part * j) / 12)), p1);
        }
      }
    });
    return fig.stop;
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
};
