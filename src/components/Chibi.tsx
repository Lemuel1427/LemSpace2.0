import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/** A small me with an ice cream who peeks in from a bottom corner when someone clicks an empty spot. */

const IGNORE = 'a,button,input,textarea,select,label,summary,img,svg,canvas,video,p,h1,h2,h3,h4,h5,h6,li,span,em,strong,figcaption,[role="dialog"],.cv-overlay';
const BASE = `${import.meta.env.BASE_URL}img/`;
// Safari only renders transparency from HEVC-with-alpha; other browsers use VP9 WebM with alpha.
const isWebKit = typeof navigator !== 'undefined' && /Apple/.test(navigator.vendor);
const SRC = isWebKit ? `${BASE}chibi.mov?v=2` : `${BASE}chibi.webm?v=2`;

export const ChibiPeek: React.FC = () => {
  const reduce = useReducedMotion();
  const [peek, setPeek] = useState<{ id: number; side: 'left' | 'right' } | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (reduce) return;
    // Fetch the clip ahead of time so the first peek starts right away.
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.href = SRC;
    document.head.appendChild(link);
    const onClick = (e: MouseEvent) => {
      if (busy.current) return;
      const t = e.target as Element | null;
      if (!t || t.closest(IGNORE)) return;
      if (window.getSelection()?.toString()) return;
      busy.current = true;
      setPeek({ id: Date.now(), side: Math.random() < 0.5 ? 'left' : 'right' });
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      link.remove();
    };
  }, [reduce]);

  const done = () => {
    busy.current = false;
    setPeek(null);
  };

  if (!peek) return null;
  const left = peek.side === 'left';
  return (
    <div
      key={peek.id}
      aria-hidden="true"
      className={`cb-peek fixed bottom-0 z-40 pointer-events-none ${left ? 'left-0' : 'right-0'}`}
    >
      <video
        src={SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={done}
        onError={done}
        ref={(v) => {
          v?.play().catch(done);
        }}
        className="block h-[190px] sm:h-[280px] w-auto"
        style={left ? undefined : { transform: 'scaleX(-1)' }}
      />
    </div>
  );
};
