import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const CONTENT =
  'a,button,input,textarea,select,label,summary,img,svg,canvas,video,figure,table,dl,p,h1,h2,h3,h4,h5,h6,li,span,em,strong,[role="dialog"]';

/** True only for bare page background: not content, not loose text, and nothing that floats over the page. */
const isBlank = (t: EventTarget | null) => {
  if (!(t instanceof Element) || t.closest(CONTENT)) return false;
  if (document.querySelector('[aria-modal="true"],.cv-overlay')) return false;
  if ([...t.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())) return false;
  for (let e: Element | null = t; e; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') return false;
  return true;
};

const BASE = `${import.meta.env.BASE_URL}img/`;
// WebKit (Safari, every iOS browser) only keeps transparency with HEVC alpha; others use VP9 WebM.
const isWebKit = typeof navigator !== 'undefined' && /Apple/.test(navigator.vendor);
const SRC = isWebKit ? `${BASE}chibi.mov?v=3` : `${BASE}chibi.webm?v=3`;

export const ChibiPeek: React.FC = () => {
  const reduce = useReducedMotion();
  const [peek, setPeek] = useState<{ id: number; side: 'left' | 'right' } | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (reduce) return;
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.href = SRC;
    document.head.appendChild(link);
    // Judged on press, because a click that closes a panel has already removed it by the time it gets here.
    let blank = false;
    const onPress = (e: PointerEvent) => {
      blank = isBlank(e.target);
    };
    const onClick = (e: MouseEvent) => {
      if (busy.current || !blank || !isBlank(e.target)) return;
      if (window.getSelection()?.toString()) return;
      busy.current = true;
      setPeek({ id: Date.now(), side: Math.random() < 0.5 ? 'left' : 'right' });
    };
    document.addEventListener('pointerdown', onPress, true);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('pointerdown', onPress, true);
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
