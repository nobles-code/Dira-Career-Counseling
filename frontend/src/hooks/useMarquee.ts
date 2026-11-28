// src/hooks/useMarquee.ts
import { useEffect, useRef } from 'react';

interface MarqueeOptions {
  /** Resting drift speed, in px per second. */
  speed?: number;
}

/**
 * A gentle, endless sideways drift that only the user's sideways pulls can change.
 * Vertical page scrolling has no effect on it.
 *
 * Structure expected:
 *   <div ref={viewportRef}>        clips the row
 *     <div ref={trackRef}>         moves
 *       <ol ref={setRef}>…</ol>    the cards
 *       <ol aria-hidden>…</ol>     an identical copy, so the loop has no seam
 *
 * Writes --s (0 to 359) on the viewport: a colour shift that completes one full
 * turn per loop, so card colours travel as the row moves.
 */
export function useMarquee({ speed = 32 }: MarqueeOptions = {}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstSet = setRef.current;
    if (!viewport || !track || !firstSet) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let x = 0; // current offset; always kept between -setWidth and 0
    let setWidth = 0;
    let extra = 0; // px/s carried over from the user's last pull; fades back to 0
    let dragging = false;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let pointerVelocity = 0;
    let lastHue = -1;
    let last = 0;
    let raf = 0;

    const measure = () => {
      setWidth = firstSet.offsetWidth;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!dragging) {
        // The pull's speed fades away, leaving only the slow leftward drift.
        extra *= Math.exp(-dt * 2.2);
        if (Math.abs(extra) < 1) extra = 0;
        x += (extra - speed) * dt;
      }
      if (setWidth > 0) x = ((x % setWidth) - setWidth) % setWidth;

      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

      const hue = setWidth > 0 ? Math.round((-x / setWidth) * 360) % 360 : 0;
      if (hue !== lastHue) {
        lastHue = hue;
        viewport.style.setProperty('--s', String(hue));
      }
    };

    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Starts drifting once the row is properly on screen, stops when it leaves.
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      threshold: 0.3,
    });

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      extra = 0;
      pointerVelocity = 0;
      lastPointerX = e.clientX;
      lastPointerTime = e.timeStamp;
      viewport.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastPointerX;
      const dtMs = Math.max(1, e.timeStamp - lastPointerTime);
      lastPointerX = e.clientX;
      lastPointerTime = e.timeStamp;
      x += dx;
      // Smoothed speed of the pull, used to carry the row on after release.
      pointerVelocity = pointerVelocity * 0.6 + ((dx / dtMs) * 1000) * 0.4;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      // Released while still moving: carry the speed. Held still first: no flick.
      const stillMoving = e.timeStamp - lastPointerTime < 80;
      extra = stillMoving ? Math.max(-2500, Math.min(2500, pointerVelocity)) : 0;
    };

    // Horizontal trackpad swipes move the row; vertical wheel/scroll is left to the page.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      x -= e.deltaX;
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(firstSet);
    window.addEventListener('resize', measure);
    observer.observe(viewport);
    viewport.addEventListener('pointerdown', onDown);
    viewport.addEventListener('pointermove', onMove);
    viewport.addEventListener('pointerup', onUp);
    viewport.addEventListener('pointercancel', onUp);
    viewport.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      viewport.removeEventListener('pointerdown', onDown);
      viewport.removeEventListener('pointermove', onMove);
      viewport.removeEventListener('pointerup', onUp);
      viewport.removeEventListener('pointercancel', onUp);
      viewport.removeEventListener('wheel', onWheel);
    };
  }, [speed]);

  return { viewportRef, trackRef, setRef };
}