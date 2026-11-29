// src/components/ui/Typewriter.tsx
import { useEffect, useRef, useState } from 'react';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Becomes true once the element enters view, or has been scrolled past (so chains never stall after an anchor jump). */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) setSeen(true);
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen]);

  return [ref, seen] as const;
}

interface TypewriterProps {
  text: string;
  active: boolean;
  onDone?: () => void;
  speed?: number; // characters per second
  className?: string;
}

export function Typewriter({ text, active, onDone, speed = 160, className }: TypewriterProps) {
  const [count, setCount] = useState(0);
  const [instant] = useState(reducedMotion);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  });

  useEffect(() => {
    if (!active) return;
    if (instant) {
      onDoneRef.current?.();
      return;
    }
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const n = Math.max(0, Math.min(text.length, Math.floor(((now - start) * speed) / 1000)));
      setCount(n);
      if (n < text.length) frame = requestAnimationFrame(tick);
      else onDoneRef.current?.();
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, instant, speed, text]);

  const shown = instant ? text.length : count;

  // The untyped remainder stays in the layout (invisible), so the box never grows while typing.
  // Screen readers get the full text at once.
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        {active && !instant && shown < text.length && (
          <span className="-mr-0.5 ml-0.5 inline-block h-[1em] w-0.5 translate-y-0.5 bg-gold motion-safe:animate-pulse" />
        )}
        <span className="invisible">{text.slice(shown)}</span>
      </span>
    </span>
  );
}