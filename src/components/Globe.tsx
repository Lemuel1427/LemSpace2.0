import React, { useEffect, useRef } from 'react';
import { runFigure } from '../lib/turn';

type V3 = [number, number, number];
export type Stop = { name: string; sub: string; lon: number; lat: number; end: boolean };

const MANILA = { lon: 121, lat: 14.6 };
const CENTRE = { lon: 121, lat: 17 };
const RAD = Math.PI / 180;

const onSphere = (lon: number, lat: number): V3 => {
  const l = (lon - CENTRE.lon) * RAD;
  const p = lat * RAD;
  return [Math.cos(p) * Math.sin(l), -Math.sin(p), Math.cos(p) * Math.cos(l)];
};

const arcTo = (b: V3) => {
  const a = onSphere(MANILA.lon, MANILA.lat);
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const lift = (1 + 0.3 * angle * Math.sin(Math.PI * t)) / Math.sin(angle);
    const u = Math.sin((1 - t) * angle) * lift;
    const v = Math.sin(t * angle) * lift;
    return [a[0] * u + b[0] * v, a[1] * u + b[1] * v, a[2] * u + b[2] * v] as V3;
  });
};

const GRATICULE: V3[][] = [
  ...Array.from({ length: 12 }, (_, i) => Array.from({ length: 41 }, (_, j) => onSphere(i * 30, -80 + j * 4))),
  ...[-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 73 }, (_, j) => onSphere(j * 5, lat))),
];

const ease = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

export const Globe: React.FC<{ stops: Stop[]; className?: string; label: string }> = ({ stops, className, label }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let land: V3[] = [];
    let start = 0;
    const home = onSphere(MANILA.lon, MANILA.lat);
    const routes = stops.map((s) => ({ ...s, at: onSphere(s.lon, s.lat), path: arcTo(onSphere(s.lon, s.lat)) }));

    const fig = runFigure(ref.current!, { release: 'home', lean: [0.12, 0.08], maxPitch: 0.9 }, ({ ctx, w, h, now, turn }) => {
      if (!start) start = now;
      const s = turn ? (now - start) / 1000 : Infinity;
      const yaw = turn ? turn.yaw + 0.16 * Math.sin(s * 0.3) : 0;
      const pitch = CENTRE.lat * RAD + (turn ? turn.pitch : 0);
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const R = Math.min(w, h) * 0.47;
      const project = (p: V3): V3 => {
        const x = p[0] * cy + p[2] * sy;
        const z = p[2] * cy - p[0] * sy;
        return [w / 2 + x * R, h / 2 + (p[1] * cp + z * sp) * R, z * cp - p[1] * sp];
      };
      const hidden = (p: V3) => p[2] < 0 && Math.hypot(p[0] - w / 2, p[1] - h / 2) < R;

      ctx.strokeStyle = '#2b2b2e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, R, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#1b1b1d';
      ctx.beginPath();
      for (const ring of GRATICULE) {
        let pen = false;
        for (const p of ring) {
          const q = project(p);
          if (q[2] < 0) pen = false;
          else if (pen) ctx.lineTo(q[0], q[1]);
          else {
            ctx.moveTo(q[0], q[1]);
            pen = true;
          }
        }
      }
      ctx.stroke();

      const size = Math.max(1, R / 190);
      ctx.fillStyle = '#ebe8e2';
      for (const p of land) {
        const q = project(p);
        if (q[2] < 0.03) continue;
        ctx.globalAlpha = 0.12 + 0.4 * q[2];
        ctx.fillRect(q[0] - size / 2, q[1] - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = '#e34234';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      routes.forEach((r, i) => {
        const shown = 48 * ease((s - 0.2 - i * 0.35) / 1.6);
        ctx.beginPath();
        let pen = false;
        for (let j = 0; j <= shown; j++) {
          const q = project(r.path[j]);
          if (hidden(q)) pen = false;
          else if (pen) ctx.lineTo(q[0], q[1]);
          else {
            ctx.moveTo(q[0], q[1]);
            pen = true;
          }
        }
        ctx.stroke();
      });

      // Labels fade near the rim, where they would run off the canvas.
      const facing = (z: number) => Math.max(0, Math.min(1, (z - 0.45) * 5));
      const big = w >= 520;
      const name = `${big ? 18 : 15}px "Instrument Serif", serif`;
      const sub = '11px "Inter Tight", sans-serif';
      const text = (t: string, x: number, y: number, color: string, font: string, end: boolean) => {
        ctx.font = font;
        ctx.textAlign = end ? 'right' : 'left';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#0b0b0c';
        ctx.strokeText(t, x, y);
        ctx.fillStyle = color;
        ctx.fillText(t, x, y);
      };
      routes.forEach((r, i) => {
        const q = project(r.at);
        ctx.globalAlpha = ease((s - 1.2 - i * 0.35) / 0.8) * Math.max(0, Math.min(1, q[2] * 5));
        if (!ctx.globalAlpha) return;
        ctx.fillStyle = '#ebe8e2';
        ctx.beginPath();
        ctx.arc(q[0], q[1], 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha *= facing(q[2]);
        const side = r.end ? -12 : 12;
        text(r.name, q[0] + side, q[1] + (r.end ? -8 : 6), '#ebe8e2', name, r.end);
        if (big) text(r.sub, q[0] + side, q[1] + (r.end ? -27 : 23), '#8c8982', sub, r.end);
      });
      const m = project(home);
      ctx.globalAlpha = Math.max(0, Math.min(1, m[2] * 5));
      if (ctx.globalAlpha) {
        ctx.fillStyle = '#e34234';
        ctx.beginPath();
        ctx.arc(m[0], m[1], 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(227,66,52,0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(m[0], m[1], 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = facing(m[2]);
        text('Manila', m[0] + 17, m[1] + 6, '#ebe8e2', name, false);
      }
      ctx.globalAlpha = 1;
    });

    let alive = true;
    fetch(`${import.meta.env.BASE_URL}data/land_dots.json`)
      .then((r) => r.json())
      .then((flat: number[]) => {
        if (!alive) return;
        for (let i = 0; i < flat.length; i += 2) land.push(onSphere(flat[i], flat[i + 1]));
        fig.still();
      });
    return () => {
      alive = false;
      fig.stop();
    };
  }, [stops]);

  return <canvas ref={ref} className={className} role="img" aria-label={label} />;
};
