export type Turn = {
  yaw: number;
  pitch: number;
  step: (dt: number) => void;
  setDrag: (on: boolean) => void;
  /** Takes whole turns out of the yaw, so easing it to zero goes the short way round. */
  unwind: () => void;
  reset: () => void;
  detach: () => void;
};

type Options = {
  /** On release: spring back to the resting view, coast to a stop, or stay exactly where it was left. */
  release: 'home' | 'coast' | 'stay';
  drag?: boolean;
  /** Radians of yaw and pitch at the far edge of the window as the cursor moves. */
  lean?: [number, number];
  maxPitch?: number;
};

const STIFFNESS = 14;
const DAMPING = 6.6;

/** Lets a canvas be turned by dragging, with a slight lean toward the cursor. */
export const attachTurn = (el: HTMLElement, { release, drag = true, lean = [0, 0], maxPitch = 0.7 }: Options): Turn => {
  let yaw = 0;
  let pitch = 0;
  let vYaw = 0;
  let vPitch = 0;
  let leanX = 0;
  let leanY = 0;
  let toX = 0;
  let toY = 0;
  let active: number | null = null;
  let x = 0;
  let y = 0;
  let at = 0;
  let moved = 0;

  // Sideways swipes turn the figure; vertical ones still scroll the page.
  const setDrag = (on: boolean) => {
    drag = on;
    active = null;
    el.style.touchAction = on ? 'pan-y' : '';
    el.style.cursor = on ? 'grab' : '';
  };
  const unwind = () => {
    yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
  };
  setDrag(drag);

  const down = (e: PointerEvent) => {
    if (!drag || active !== null || e.button !== 0) return;
    active = e.pointerId;
    el.setPointerCapture(e.pointerId);
    el.style.cursor = 'grabbing';
    x = e.clientX;
    y = e.clientY;
    at = e.timeStamp;
    moved = 0;
    vYaw = vPitch = 0;
  };
  const move = (e: PointerEvent) => {
    if (e.pointerId !== active) return;
    const k = 3.2 / Math.max(260, el.clientWidth);
    const dx = (e.clientX - x) * k;
    const dy = (e.clientY - y) * k;
    const dt = Math.max(8, e.timeStamp - at) / 1000;
    moved += Math.abs(e.clientX - x) + Math.abs(e.clientY - y);
    x = e.clientX;
    y = e.clientY;
    at = e.timeStamp;
    yaw += dx;
    pitch = Math.max(-maxPitch, Math.min(maxPitch, pitch + dy));
    vYaw = vYaw * 0.6 + Math.max(-6, Math.min(6, dx / dt)) * 0.4;
  };
  const up = (e: PointerEvent) => {
    if (e.pointerId !== active) return;
    active = null;
    el.style.cursor = 'grab';
    if (e.timeStamp - at > 80) vYaw = 0;
    if (release === 'home') unwind();
  };
  const click = (e: MouseEvent) => {
    if (moved > 5) e.stopPropagation();
  };
  const hover = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || active !== null) return;
    toX = (e.clientX / window.innerWidth - 0.5) * 2;
    toY = (e.clientY / window.innerHeight - 0.5) * 2;
  };

  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('click', click);
  window.addEventListener('pointermove', hover);

  return {
    get yaw() {
      return yaw + leanX * lean[0];
    },
    get pitch() {
      return pitch + leanY * lean[1];
    },
    step(ms) {
      const dt = Math.min(ms, 40) / 1000;
      const follow = 1 - Math.exp(-dt * 3);
      leanX += (toX - leanX) * follow;
      leanY += (toY - leanY) * follow;
      if (active !== null || release === 'stay') return;
      if (release === 'home') vYaw += (-STIFFNESS * yaw - DAMPING * vYaw) * dt;
      else vYaw *= Math.exp(-dt * 2.2);
      vPitch += (-STIFFNESS * pitch - DAMPING * vPitch) * dt;
      yaw += vYaw * dt;
      pitch += vPitch * dt;
    },
    setDrag,
    unwind,
    reset() {
      yaw = pitch = vYaw = vPitch = 0;
    },
    detach() {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click);
      window.removeEventListener('pointermove', hover);
    },
  };
};

type Frame = { ctx: CanvasRenderingContext2D; w: number; h: number; now: number; turn: Turn | null };

/** Runs a canvas figure: sizing, pausing off screen, dragging, and a single still frame under reduced motion. */
export const runFigure = (canvas: HTMLCanvasElement, options: Options, draw: (f: Frame) => void) => {
  const ctx = canvas.getContext('2d')!;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const turn = reduce ? null : attachTurn(canvas, options);
  let raf = 0;
  let last = 0;
  const paint = (now: number) => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    draw({ ctx, w, h, now, turn });
  };
  const loop = (now: number) => {
    turn!.step(last ? now - last : 16);
    last = now;
    paint(now);
    raf = requestAnimationFrame(loop);
  };
  const still = () => paint(0);
  const io = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    last = 0;
    if (entry.isIntersecting) raf = requestAnimationFrame(loop);
  }, { rootMargin: '0px 0px -12% 0px' });
  if (reduce) {
    still();
    document.fonts.ready.then(still);
    window.addEventListener('resize', still);
  } else io.observe(canvas);
  return {
    still: () => reduce && still(),
    stop: () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      turn?.detach();
      window.removeEventListener('resize', still);
    },
  };
};
