// src/components/sections/ApproachBits.tsx
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Value } from '../../types/content';

export const bodyText = 'text-lg leading-relaxed text-navy/85';

export const Dot = () => (
  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
);

// Flips to true the first time the element is on screen and stays true, so effects play once.
export function useSeen<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!('IntersectionObserver' in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen] as const;
}

// Writes scroll progress (0 to 1) into --p on the element. CSS reads it, so scrolling never re-renders.
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.55 - top) / height;
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return ref;
}

export function Compass({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <circle cx="32" cy="32" r="28" />
      <path d="M32 12l7 20H25Z" fill="currentColor" />
      <path d="M32 52l-7-20h14Z" />
    </svg>
  );
}

// Strokes on a 64x64 grid.
export const ICONS = {
  person: ['M32 30a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M14 54c0-10 8-16 18-16s18 6 18 16'],
  search: ['M28 46a18 18 0 1 0 0-36 18 18 0 0 0 0 36Z', 'M41 41l15 15'],
  signpost: ['M32 8v48', 'M32 14h18l6 6-6 6H32', 'M32 34H14l-6 6 6 6h18'],
  flag: ['M16 56V8', 'M16 12h32l-8 10 8 10H16'],
  stairs: ['M8 54h14V40h14V26h14V12h6'],
  book: ['M8 14h18c3 0 6 2 6 6v36c0-3-3-5-6-5H8Z', 'M56 14H38c-3 0-6 2-6 6v36c0-3 3-5 6-5h18Z'],
  list: ['M14 8h36v48H14Z', 'M23 22h4M23 34h4M23 46h4M33 22h12M33 34h12M33 46h12'],
  link: ['M8 32a16 16 0 1 0 32 0 16 16 0 1 0-32 0', 'M24 32a16 16 0 1 0 32 0 16 16 0 1 0-32 0'],
  check: ['M10 34l14 14 30-30'],
} as const;

export type IconName = keyof typeof ICONS;

// Self-drawing line icon: each stroke draws in turn once `seen` is true.
export function DrawIcon({
  paths,
  seen,
  delay = 0,
  weight = 3,
  className = '',
}: {
  paths: readonly string[];
  seen: boolean;
  delay?: number;
  weight?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          style={{ strokeDashoffset: seen ? 0 : 1, transitionDelay: `${delay + i * 150}ms` }}
          className="[stroke-dasharray:1_2] transition-[stroke-dashoffset] duration-[900ms] ease-out motion-reduce:transition-none"
        />
      ))}
    </svg>
  );
}

type Dir = 'left' | 'right' | 'up';

// Plays a keyframe entrance from index.css once on screen: `wobble` for cards, `swing` for text
// (swing has no 'up'). Hidden until seen; with reduced motion the class has no animation, so it just appears.
// hover:z-20 lets a zoomed card sit above its neighbours despite the animation's stacking context.
export function Enter({
  from = 'up',
  kind = 'wobble',
  delay = 0,
  threshold = 0.2,
  className = '',
  children,
}: {
  from?: Dir;
  kind?: 'wobble' | 'swing';
  delay?: number;
  threshold?: number;
  className?: string;
  children: ReactNode;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>(threshold);
  return (
    <div
      ref={ref}
      style={{ '--d': `${delay}ms` } as CSSProperties}
      className={`relative hover:z-20 ${seen ? `enter-${kind}-${from}` : 'opacity-0'} ${className}`}
    >
      {children}
    </div>
  );
}

export type Tone = 'navy' | 'teal' | 'white';

// Dark cards take light text and a white icon badge; white cards take a navy badge.
export const TONES: Record<Tone, { box: string; title: string; text: string; badge: string; shine: string }> = {
  navy: {
    box: 'border-gold/70 bg-linear-to-br from-navy via-navy to-teal-dark/80',
    title: 'text-white',
    text: 'text-white/80',
    badge: 'bg-white text-navy',
    shine: 'bg-white/20',
  },
  teal: {
    box: 'border-gold/70 bg-linear-to-br from-teal-dark via-teal-dark to-navy',
    title: 'text-white',
    text: 'text-white/85',
    badge: 'bg-white text-teal-dark',
    shine: 'bg-white/20',
  },
  white: {
    box: 'border-navy/15 bg-white',
    title: 'text-navy',
    text: 'text-navy/80',
    badge: 'bg-navy text-gold',
    shine: 'bg-gold/25',
  },
};

// Bordered card: zooms and tilts on hover, border turns gold, a light sweep crosses it.
// Pass `zoom` to soften the hover on wide cards.
export function DeepCard({
  tone,
  zoom = 'motion-safe:hover:scale-[1.04] motion-safe:hover:-rotate-1',
  className = '',
  children,
}: {
  tone: Tone;
  zoom?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl border-2 shadow-md transition duration-300 hover:border-gold hover:shadow-2xl ${zoom} ${TONES[tone].box} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -translate-x-full -skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[500%] motion-reduce:hidden ${TONES[tone].shine}`}
      />
      {children}
    </div>
  );
}

// Card with a self-drawing icon in a round badge; shared by "We help individuals" and "What you can gain".
export function IconCard({
  icon,
  item,
  index,
  tone,
}: {
  icon: IconName;
  item: Value;
  index: number;
  tone: Tone;
}) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  const t = TONES[tone];
  const from = (['left', 'up', 'right'] as const)[index % 3];
  return (
    <Enter from={from} delay={index * 100} className="h-full">
      <div ref={ref} className="h-full">
        <DeepCard tone={tone} className="p-7">
          <span
            className={`flex h-16 w-16 items-center justify-center rounded-full shadow-md transition duration-700 motion-safe:group-hover:rotate-[360deg] ${t.badge}`}
          >
            <DrawIcon
              paths={ICONS[icon]}
              seen={seen}
              delay={300 + index * 90}
              className="h-9 w-9"
            />
          </span>
          <Enter kind="swing" from="left" delay={250}>
            <h3 className={`mt-5 text-xl font-semibold ${t.title}`}>{item.title}</h3>
          </Enter>
          <Enter kind="swing" from="right" delay={400}>
            <p className={`mt-3 leading-relaxed ${t.text}`}>{item.description}</p>
          </Enter>
        </DeepCard>
      </div>
    </Enter>
  );
}