import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/** A small me, walking across the bottom of the page with an ice cream. Click any empty space to send him off. */

const SKIN = '#d9a47c';
const SKIN_SHADE = '#c48d66';
const HAIR = '#1a1615';
const BLACK = '#141414';
const VERM = '#e34234';

export const ChibiFigure: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 120 170" className={className} aria-hidden="true">
    <style>{`
      .cb-body { animation: cb-bob 1s ease-in-out infinite; transform-origin: 60px 160px; }
      .cb-thigh { animation: cb-thigh 1s linear infinite; }
      .cb-shin  { animation: cb-shin 1s linear infinite; }
      .cb-l2 { animation-delay: -.5s; }
      .cb-arm  { animation: cb-swing 1s ease-in-out infinite; transform-origin: 44px 100px; }
      @keyframes cb-bob { 0%,100% { transform: translateY(0) } 25%,75% { transform: translateY(-2.5px) } 50% { transform: translateY(0) } }
      @keyframes cb-thigh {
        0%   { transform: rotate(22deg) }
        50%  { transform: rotate(-22deg) }
        100% { transform: rotate(22deg) }
      }
      @keyframes cb-shin {
        0%   { transform: rotate(0deg) }
        18%  { transform: rotate(42deg) }
        36%  { transform: rotate(22deg) }
        50%  { transform: rotate(0deg) }
        100% { transform: rotate(0deg) }
      }
      @keyframes cb-swing { 0%,100% { transform: rotate(18deg) } 50% { transform: rotate(-18deg) } }
    `}</style>
    <ellipse cx="60" cy="166" rx="24" ry="3" fill="#000" opacity="0.35" />

    {/* legs: thigh swings from the hip, shin bends at the knee; the two legs run half a cycle apart */}
    {[{ x: 47, cls: 'cb-l1' }, { x: 62, cls: 'cb-l2' }].map(({ x, cls }) => (
      <g key={cls} className={`cb-thigh ${cls}`} style={{ transformOrigin: `${x + 5.5}px 127px` }}>
        <rect x={x} y="125" width="11" height="17" rx="5" fill="#2a2a2c" />
        <g className={`cb-shin ${cls}`} style={{ transformOrigin: `${x + 5.5}px 140px` }}>
          <rect x={x + 0.5} y="137" width="10" height="18" rx="4.5" fill="#2a2a2c" />
          <path d={`M${x - 3} 153 h16 a3 3 0 0 1 3 3 v2 a2 2 0 0 1 -2 2 h-17 a3 3 0 0 1 -3 -3 a4 4 0 0 1 3 -4z`} fill="#f1eee8" />
          <rect x={x - 5} y="157" width="21" height="2.4" rx="1.2" fill={VERM} />
        </g>
      </g>
    ))}

    <g className="cb-body">
      {/* free arm, swinging */}
      <g className="cb-arm">
        <rect x="37" y="96" width="10" height="26" rx="5" fill={SKIN} />
        <rect x="36" y="94" width="12" height="11" rx="4" fill={BLACK} />
        <rect x="36" y="103" width="12" height="2.5" fill={VERM} />
      </g>

      {/* torso: black half-zip polo with vermilion collar and trim */}
      <path d="M43 98 q0 -6 8 -8 h18 q8 2 8 8 v30 q0 3 -3 3 h-28 q-3 0 -3 -3z" fill={BLACK} stroke="#3a3a3d" strokeWidth="0.8" />
      <path d="M51 90 l9 9 l9 -9 l-3 -1 l-6 6 l-6 -6z" fill={VERM} />
      <line x1="60" y1="99" x2="60" y2="114" stroke={VERM} strokeWidth="1.4" />
      <circle cx="60" cy="114.5" r="1.3" fill={VERM} />
      <rect x="43" y="127" width="34" height="3" fill={VERM} opacity="0.9" />

      {/* arm holding the cone up */}
      <rect x="73" y="94" width="12" height="11" rx="4" fill={BLACK} />
      <rect x="73" y="103" width="12" height="2.5" fill={VERM} />
      <path d="M78 104 q2 8 8 10 l3 -5 q-4 -2 -5 -7z" fill={SKIN} />
      <circle cx="88" cy="108" r="4.2" fill={SKIN} />

      {/* ice cream */}
      <path d="M83 98 l5 14 l5 -14z" fill="#d9a35b" />
      <path d="M84.5 101 l7 3 M86 105.5 l4.5 2 M91.5 101 l-6 3.5" stroke="#b98339" strokeWidth="0.8" />
      <circle cx="88" cy="95" r="6" fill="#f4e9d6" />
      <circle cx="88" cy="88" r="5.2" fill={VERM} />
      <path d="M83 96.5 q2 2.5 4 0 q2 2.5 4 0 q1.5 2 2.5 0" fill="none" stroke="#f4e9d6" strokeWidth="2" strokeLinecap="round" />
      <circle cx="86.3" cy="86.6" r="1.1" fill="#fff" opacity="0.7" />

      {/* head */}
      <rect x="54" y="82" width="12" height="10" rx="4" fill={SKIN_SHADE} />
      <ellipse cx="60" cy="56" rx="29" ry="30" fill={SKIN} />
      <ellipse cx="31.5" cy="60" rx="4" ry="6" fill={SKIN} />
      <ellipse cx="88.5" cy="60" rx="4" ry="6" fill={SKIN} />

      {/* hair: short sides, full textured top swept to one side */}
      <path
        d="M30 58 q-4 -26 14 -38 q12 -9 30 -6 q14 3 20 16 q4 8 3 22 q-4 -10 -10 -14 q-6 6 -18 6 q-12 0 -20 -6 q-8 4 -11 12 q-4 2 -8 8z"
        fill={HAIR}
      />
      <path d="M44 22 q8 -8 20 -6 q-12 2 -16 10z M66 16 q12 0 18 8 q-8 -4 -16 -3z" fill="#2b2523" />
      <path d="M31 56 q0 -8 3 -12 v14z M89 56 q0 -8 -3 -12 v14z" fill={HAIR} opacity="0.85" />
      <path d="M40 40 q10 -14 30 -12 q10 1 16 8 q-12 -4 -24 0 q-10 3 -22 4z" fill={HAIR} />
      <path d="M52 20 q4 8 2 16 M64 18 q6 6 8 14 M76 22 q4 4 6 10" stroke="#3a322f" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* glasses: thin, light frames */}
      <g fill="none" stroke="#bdb6aa" strokeWidth="1.05">
        <rect x="38" y="54" width="17" height="12" rx="4" />
        <rect x="65" y="54" width="17" height="12" rx="4" />
        <path d="M55 59 q5 -3 10 0" />
      </g>
      <g fill="#fff" opacity="0.1">
        <rect x="39" y="55" width="15" height="10" rx="3.5" />
        <rect x="66" y="55" width="15" height="10" rx="3.5" />
      </g>

      {/* face */}
      <ellipse cx="46.5" cy="60.5" rx="2.6" ry="3.2" fill="#1c1715" />
      <ellipse cx="73.5" cy="60.5" rx="2.6" ry="3.2" fill="#1c1715" />
      <circle cx="47.4" cy="59.4" r="0.9" fill="#fff" />
      <circle cx="74.4" cy="59.4" r="0.9" fill="#fff" />
      <path d="M41.5 51 q5 -2.5 10 -0.5 M68.5 50.5 q5 -2 10 0.5" stroke="#1a1615" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <ellipse cx="42" cy="70" rx="4" ry="2.2" fill="#e88a78" opacity="0.35" />
      <ellipse cx="78" cy="70" rx="4" ry="2.2" fill="#e88a78" opacity="0.35" />
      <path d="M54 72 q6 5 12 0" stroke="#7a3d2e" strokeWidth="1.6" fill="#fff" strokeLinecap="round" />
    </g>
  </svg>
);

const IGNORE = 'a,button,input,textarea,select,label,summary,img,svg,canvas,video,p,h1,h2,h3,h4,h5,h6,li,span,em,strong,figcaption,[role="dialog"],.cv-overlay';
const SPEED = 130; // px per second

export const ChibiWalker: React.FC = () => {
  const reduce = useReducedMotion();
  const [walk, setWalk] = useState<{ id: number; dir: 1 | -1; dur: number } | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (busy.current) return;
      const t = e.target as Element | null;
      if (!t || t.closest(IGNORE)) return;
      if (window.getSelection()?.toString()) return;
      busy.current = true;
      const size = window.innerWidth < 640 ? 84 : 120;
      setWalk({ id: Date.now(), dir: Math.random() < 0.5 ? 1 : -1, dur: (window.innerWidth + size * 2) / SPEED });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [reduce]);

  if (!walk) return null;
  const from = walk.dir === 1 ? 'calc(-1 * var(--cb-w))' : '100vw';
  const to = walk.dir === 1 ? '100vw' : 'calc(-1 * var(--cb-w))';

  return (
    <div
      key={walk.id}
      className="fixed bottom-0 left-0 z-40 pointer-events-none [--cb-w:84px] sm:[--cb-w:120px] w-[var(--cb-w)]"
      style={{ animation: `cb-walk ${walk.dur}s linear forwards`, ['--cb-from' as string]: from, ['--cb-to' as string]: to }}
      onAnimationEnd={(e) => {
        if (e.animationName !== 'cb-walk') return;
        busy.current = false;
        setWalk(null);
      }}
    >
      <div style={{ transform: walk.dir === -1 ? 'scaleX(-1)' : undefined }}>
        <ChibiFigure className="w-full h-auto block" />
      </div>
    </div>
  );
};
