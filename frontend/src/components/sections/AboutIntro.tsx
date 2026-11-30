// src/components/sections/AboutIntro.tsx
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { about } from '../../content/about';
import { aboutHero, aboutHeroMobile } from '../../content/imagery';
import CompassMark from '../ui/CompassMark';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import { reducedMotion, Typewriter, useInView } from '../ui/Typewriter';

// How far the hero photo bleeds below the hero into the story section before fading to white.
const BLEED = '34rem';
const navy = (pct: number) => `color-mix(in srgb, var(--color-navy) ${pct}%, transparent)`;
// The compass art points up; atan2 measures from the +x axis.
const NEEDLE_OFFSET = 90;
const SPIN_MS = 1400;

type CompassMode = 'idle' | 'track' | 'spin';

// The compass points at the pointer (mouse or finger) while it is inside the story section. When the pointer
// leaves, it spins down to rest and the idle swing resumes. Rotation is written straight to the DOM so a
// pointer move never triggers a React re-render; only idle/track/spin changes go through state.
function usePointerCompass() {
  const compassRef = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const live = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [mode, setMode] = useState<CompassMode>('idle');

  useEffect(() => () => clearTimeout(timer.current), []);

  const turn = (deg: number, ms: number) => {
    const el = compassRef.current;
    if (!el) return;
    angle.current = deg;
    el.style.transition = reducedMotion() ? 'none' : `transform ${ms}ms cubic-bezier(0.15, 0.85, 0.25, 1)`;
    el.style.transform = `rotate(${deg}deg)`;
  };

  const point = (e: ReactPointerEvent) => {
    const el = compassRef.current;
    if (!el) return;
    clearTimeout(timer.current);
    live.current = true;
    setMode('track');
    const box = el.getBoundingClientRect();
    const dx = e.clientX - (box.left + box.width / 2);
    const dy = e.clientY - (box.top + box.height / 2);
    const target = (Math.atan2(dy, dx) * 180) / Math.PI + NEEDLE_OFFSET;
    // Shortest way round, so the needle never whips through a full turn at the +-180 seam.
    const delta = ((((target - angle.current) % 360) + 540) % 360) - 180;
    turn(angle.current + delta, 180);
  };

  const release = () => {
    if (!live.current) return;
    live.current = false;
    const rest = () => {
      const el = compassRef.current;
      if (el) {
        el.style.transition = 'none';
        el.style.transform = ''; // whole turns look identical to 0deg, so the reset is invisible
      }
      angle.current = 0;
      setMode('idle');
    };
    if (reducedMotion()) return rest();
    setMode('spin');
    turn((Math.ceil(angle.current / 360) + 2) * 360, SPIN_MS);
    timer.current = setTimeout(rest, SPIN_MS);
  };

  return {
    compassRef,
    mode,
    areaProps: { onPointerEnter: point, onPointerMove: point, onPointerLeave: release, onPointerCancel: release },
  };
}

interface TypedParagraphProps {
  text: string;
  open: boolean;
  onDone: () => void;
}

// Types only when in view AND the previous paragraph has finished, so reading order is preserved.
function TypedParagraph({ text, open, onDone }: TypedParagraphProps) {
  const [ref, seen] = useInView<HTMLParagraphElement>();
  return (
    <p ref={ref}>
      <Typewriter text={text} active={seen && open} onDone={onDone} />
    </p>
  );
}

export default function AboutIntro() {
  const [lead, first, ...rest] = about.story;
  const [done, setDone] = useState(0);
  const { compassRef, mode, areaProps } = usePointerCompass();
  const progress = ((1 + done) / (1 + rest.length)) * 100;
  const { word, language, meaning } = about.nameMeaning;
  const idle = mode === 'idle';
  const textShade = `linear-gradient(to bottom, #000 calc(100% - ${BLEED} - 10rem), transparent calc(100% - ${BLEED} + 6rem))`;
  const tint = `linear-gradient(to bottom, ${navy(52)}, ${navy(46)} calc(100% - ${BLEED}), ${navy(28)} calc(100% - ${BLEED} * 0.7), ${navy(10)} calc(100% - ${BLEED} * 0.4), #fff)`;

  return (
    <>
      <section className="relative isolate flex min-h-[42rem] bg-navy py-12 text-white md:min-h-[36rem] md:items-center md:py-24">
        {/* The photo layer is taller than the hero (see BLEED); the story section sits above it at z-10. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-20 overflow-hidden bg-navy" style={{ bottom: `-${BLEED}` }}>
           <picture className="block h-[44rem] w-full md:h-full">
            <source media="(max-width: 767px)" srcSet={aboutHeroMobile} />
            <img
                src={aboutHero}
                alt=""
                className="h-full w-full object-contain object-[50%_5rem] [mask-image:linear-gradient(to_bottom,transparent,#000_8%,#000_82%,transparent)] md:object-cover md:object-[70%_20%] md:[mask-image:none] md:motion-safe:animate-settle"
            />
          </picture>
{/* One continuous navy tint that eases to white deep in the story section, so there is no seam at the hero edge */}
          <div className="absolute inset-0" style={{ backgroundImage: tint }} />
          {/* Extra darkening behind the hero text, faded out smoothly across the hero edge */}
          <div
            className="absolute inset-0 bg-linear-to-b from-navy/70 via-navy/5 to-navy/70 md:bg-none md:bg-navy/25 lg:bg-transparent lg:bg-linear-to-r lg:from-navy/80 lg:via-navy/45 lg:to-transparent"
            style={{ maskImage: textShade, WebkitMaskImage: textShade }}
          />
        </div>
        <Container className="flex w-full flex-col md:block">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold motion-safe:animate-fade-up">
            {about.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight motion-safe:animate-fade-up [animation-delay:120ms] sm:text-5xl">
            {about.heading}
          </h1>
          <p className="mt-4 flex flex-wrap gap-x-3 font-serif text-xl text-gold/90">
            {about.tagline.split(' ').map((w, i) => (
              <span key={w} className="motion-safe:animate-fade-up" style={{ animationDelay: `${300 + i * 160}ms` }}>
                {w}
              </span>
            ))}
          </p>
          <p className="mt-auto max-w-2xl pt-6 text-lg leading-relaxed text-white/85 motion-safe:animate-fade-up [animation-delay:700ms] md:mt-6 md:pt-0">
            {lead}
          </p>
        </Container>
      </section>

      <section className="relative z-10 py-16 md:py-20" {...areaProps}>
       <Container className="grid gap-12 lg:grid-cols-[minmax(0,30rem)_1fr]">
          <div className="relative rounded-3xl bg-white/85 py-6 pl-10 pr-6 text-lg leading-relaxed text-navy/85 shadow-xl backdrop-blur-sm sm:py-8 sm:pr-8">
            {/* Reading-progress rail: fills as each paragraph finishes typing */}
            <span aria-hidden="true" className="absolute inset-y-6 left-5 w-0.5 rounded-full bg-navy/10 sm:inset-y-8">
              <span
                className="block w-full rounded-full bg-gold transition-[height] duration-700 ease-out"
                style={{ height: `${progress}%` }}
              />
            </span>
            <div className="space-y-5">
              <p>{first}</p>
              {rest.map((text, i) => (
                <TypedParagraph
                  key={text}
                  text={text}
                  open={done >= i}
                  onDone={() => setDone((d) => Math.max(d, i + 1))}
                />
              ))}
            </div>
          </div>

          <Reveal delay={150} className="self-start lg:sticky lg:top-28 lg:w-72 lg:justify-self-end">
            <aside className="rounded-2xl bg-mist p-8 text-center">
              <div className="relative mx-auto h-28 w-28">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-gold/50 motion-safe:animate-ping [animation-duration:3s]"
                />
                <div
                  ref={compassRef}
                  className={`relative h-28 w-28 transition-colors will-change-transform ${
                    idle ? 'text-navy/50 motion-safe:animate-swing' : 'text-teal-dark'
                  }`}
                >
                  <CompassMark className="h-28 w-28" />
                </div>
              </div>
              <p className="mt-4 font-serif text-5xl font-semibold">
                <span className="sr-only">{word}</span>
                <span aria-hidden="true">
                  {word.split('').map((letter, i) => (
                    <span
                      key={i}
                      className={`inline-block ${idle ? 'motion-safe:animate-dance' : ''}`}
                      style={{ animationDelay: `${i * 180}ms` }}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-widest text-teal-dark">
                {language} for “{meaning}”
              </p>
            </aside>
          </Reveal>
        </Container>
      </section>
    </>
  );
}