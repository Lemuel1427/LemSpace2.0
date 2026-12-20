import React, { useEffect, useRef } from 'react';
import { attachTurn } from '../lib/turn';

type Segment = { chain: string; pts: [number, number, number][] };

/** C-alpha trace of two RIPK1 kinase domains (PDB 6RLN); data in public/data/ripk1_6rln_ca.json. */
export const ProteinCanvas: React.FC<{ className?: string; drawInMs?: number; draggable?: boolean }> = ({ className, drawInMs = 2600, draggable = true }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const turn = reduce || !draggable ? null : attachTurn(canvas, { release: 'coast', maxPitch: 1.1 });
    let segs: Segment[] = [];
    let raf = 0;
    let visible = true;
    let gone = false;
    let start = 0;
    let last = 0;
    let angle = 0.6;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      if (reduce && segs.length) raf = requestAnimationFrame(draw);
    };

    const draw = (now: number) => {
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      if (!start) start = now;
      if (!reduce) angle += dt * 0.00012;
      turn?.step(dt);
      const yaw = angle + tilt.x * 0.5 - (turn?.yaw ?? 0);
      const pitch = 0.25 + tilt.y * 0.4 + (turn?.pitch ?? 0);
      tilt.x += (tilt.tx - tilt.x) * 0.04;
      tilt.y += (tilt.ty - tilt.y) * 0.04;
      const progress = reduce ? 1 : Math.min((now - start) / drawInMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const scale = Math.min(w, h) / 120;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cx = Math.cos(pitch);
      const sx = Math.sin(pitch);

      const project = (p: [number, number, number]) => {
        const x1 = p[0] * cy + p[2] * sy;
        const z1 = -p[0] * sy + p[2] * cy;
        const y2 = p[1] * cx - z1 * sx;
        const z2 = p[1] * sx + z1 * cx;
        const persp = 220 / (220 + z2);
        return [w / 2 + x1 * scale * persp, h * 0.44 + y2 * scale * persp, z2] as const;
      };

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const dpr = w / canvas.getBoundingClientRect().width || 1;
      for (const seg of segs) {
        const n = Math.max(2, Math.floor(seg.pts.length * eased));
        const pts = seg.pts.slice(0, n).map(project);
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0, z0] = pts[i - 1];
          const [x1, y1, z1] = pts[i];
          const depth = Math.max(0, Math.min(1, 0.55 - (z0 + z1) / 2 / 50));
          ctx.strokeStyle =
            seg.chain === 'B'
              ? `rgba(227,66,52,${0.25 + depth * 0.7})`
              : `rgba(235,232,226,${0.18 + depth * 0.6})`;
          ctx.lineWidth = (0.6 + depth * 1.2) * dpr;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    fetch(`${import.meta.env.BASE_URL}data/ripk1_6rln_ca.json`)
      .then((r) => r.json())
      .then((data: Segment[]) => {
        if (gone) return;
        const all = data.flatMap((s) => s.pts);
        const c = [0, 1, 2].map((k) => all.reduce((a, p) => a + p[k], 0) / all.length);
        segs = data.map((s) => ({ chain: s.chain, pts: s.pts.map((p) => [p[0] - c[0], p[1] - c[1], p[2] - c[2]]) as Segment['pts'] }));
        resize();
        if (!reduce) raf = requestAnimationFrame(draw);
      });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.buttons) return;
      tilt.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      tilt.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce && segs.length) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(canvas);
    window.addEventListener('resize', resize);
    if (!reduce) window.addEventListener('pointermove', onMove);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      turn?.detach();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [drawInMs, draggable]);

  return <canvas ref={canvasRef} className={className} aria-label="Rotating C-alpha trace of two RIPK1 kinase domains" role="img" />;
};
