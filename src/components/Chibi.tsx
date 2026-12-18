import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

/** A small me with an ice cream who peeks in from a bottom corner when someone clicks an empty spot. */

const IGNORE = 'a,button,input,textarea,select,label,summary,img,svg,canvas,video,p,h1,h2,h3,h4,h5,h6,li,span,em,strong,figcaption,[role="dialog"],.cv-overlay';
const SRC = `${import.meta.env.BASE_URL}img/chibi-peek.webp`;

export const ChibiPeek: React.FC = () => {
  const reduce = useReducedMotion();
  const [peek, setPeek] = useState<{ id: number; side: 'left' | 'right' } | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (reduce) return;
    // Warm the cache so the first peek doesn't arrive late.
    const img = new Image();
    img.src = SRC;
    const onClick = (e: MouseEvent) => {
      if (busy.current) return;
      const t = e.target as Element | null;
      if (!t || t.closest(IGNORE)) return;
      if (window.getSelection()?.toString()) return;
      busy.current = true;
      setPeek({ id: Date.now(), side: Math.random() < 0.5 ? 'left' : 'right' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [reduce]);

  if (!peek) return null;
  const left = peek.side === 'left';
  return (
    <div
      key={peek.id}
      aria-hidden="true"
      className={`cb-peek fixed bottom-0 z-40 pointer-events-none ${left ? 'left-0 cb-peek-l' : 'right-0 cb-peek-r'}`}
      onAnimationEnd={(e) => {
        if (e.target !== e.currentTarget) return;
        busy.current = false;
        setPeek(null);
      }}
    >
      <div className="cb-peek-sway">
        <img
          src={SRC}
          alt=""
          draggable={false}
          className="block h-[150px] sm:h-[220px] w-auto select-none"
          style={left ? undefined : { transform: 'scaleX(-1)' }}
        />
      </div>
    </div>
  );
};
