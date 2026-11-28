// src/components/sections/HowItWorks.tsx
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import diraMark from '../../assets/dira-mark.webp';
import { howItWorks } from '../../content/extras';
import { howItWorksImages } from '../../content/howItWorksImages';
import { site } from '../../content/site';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';

const STEP_SECONDS = 6; // how long each card plays
const HOLD_MS = 250; // pressing longer than this counts as "hold to pause", not a tap

// Each step gets its own colour. Edit the numbers to change the palette.
const hueOf = (i: number) => (190 + i * 100) % 360;
const lineColor = (i: number) => `oklch(0.82 0.16 ${hueOf(i)})`;
const shade = (i: number) => {
  const h = hueOf(i);
  return `linear-gradient(to top, oklch(0.2 0.05 ${h}) 8%, oklch(0.26 0.07 ${h} / 0.82) 45%, oklch(0.3 0.09 ${h} / 0.4) 100%)`;
};

function Chevron({ side }: { side: 'left' | 'right' }) {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={side === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </span>
  );
}

export default function HowItWorks() {
  const steps = howItWorks.steps;
  const count = steps.length;

  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0); // bumps to restart the current card's line
  const [held, setHeld] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);

  const frameRef = useRef<HTMLDivElement>(null);
  const pressStart = useRef(0);
  const suppressClick = useRef(false);

  // Only play while the story is on screen.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.5,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paused = held || focused || !inView;

  const go = (delta: 1 | -1) => {
    if (delta === 1) setActive((i) => (i + 1) % count);
    else if (active === 0) setRun((r) => r + 1); // first card: restart it
    else setActive((i) => i - 1);
  };

  // Press and hold pauses; a quick tap navigates.
  const hold = {
    onPointerDown: () => {
      pressStart.current = performance.now();
      suppressClick.current = false;
      setHeld(true);
    },
    onPointerUp: () => {
      suppressClick.current = performance.now() - pressStart.current > HOLD_MS;
      setHeld(false);
    },
    onPointerLeave: () => setHeld(false),
    onPointerCancel: () => {
      suppressClick.current = true;
      setHeld(false);
    },
    onContextMenu: (e: MouseEvent) => e.preventDefault(),
  };

  const tap = (delta: 1 | -1) => () => {
    if (suppressClick.current) {
      suppressClick.current = false; // this was a hold, not a tap
      return;
    }
    go(delta);
  };

  const current = steps[active];

  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h2 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">{howItWorks.heading}</h2>
          <span className="mx-auto mt-4 block h-1 w-14 rounded-full bg-gold lg:mx-0" />
          <p className="mt-5 text-lg text-navy/80">{howItWorks.intro}</p>
          <p className="mt-6 text-sm text-navy/60">
            Tap the left or right side to move between steps. Press and hold to pause.
          </p>
        </Reveal>

        <Reveal delay={150}>
          {/* Screen readers get every step as plain text. */}
          <ol className="sr-only">
            {steps.map((item) => (
              <li key={item.step}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>

          <div
            ref={frameRef}
            role="group"
            aria-roledescription="carousel"
            aria-label={howItWorks.heading}
            onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
            onBlur={() => setFocused(false)}
            className="relative mx-auto h-[min(36rem,calc(100svh-9rem))] min-h-[26rem] w-full max-w-md select-none overflow-hidden rounded-3xl bg-navy-dark text-white shadow-2xl shadow-navy/30"
          >
            {/* Everything you see: hidden from screen readers (they use the list above). */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {steps.map((item, i) => (
                <div
                  key={item.step}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    i === active ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {howItWorksImages[i] && (
                    <img
                      src={howItWorksImages[i]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover motion-safe:animate-kenburns"
                    />
                  )}
                  <div className="absolute inset-0" style={{ background: shade(i) }} />
                </div>
              ))}

              {/* Progress lines + identity row */}
              <div className="absolute inset-x-4 top-4 z-10">
                <div className="flex gap-1.5">
                  {steps.map((item, i) => (
                    <span key={item.step} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                      <span
                        key={i === active ? `${active}-${run}` : i}
                        className={`block h-full origin-left rounded-full ${
                          i === active
                            ? 'motion-safe:animate-story-fill motion-reduce:scale-x-100'
                            : i < active
                              ? 'scale-x-100'
                              : 'scale-x-0'
                        }`}
                        style={{
                          background: lineColor(i),
                          animationDuration: `${STEP_SECONDS}s`,
                          animationPlayState: paused ? 'paused' : 'running',
                        }}
                        onAnimationEnd={
                          i === active
                            ? (e) => {
                                if (e.animationName === 'story-fill') go(1);
                              }
                            : undefined
                        }
                      />
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2.5">
                  <img src={diraMark} alt="" width={32} height={32} className="h-8 w-8 rounded-full bg-white p-1" />
                  <span className="text-sm font-semibold">{site.name}</span>
                  <span className="ml-auto text-xs tabular-nums text-white/75">
                    {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* The card's words */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 pb-8 sm:p-8">
                <div key={active} className="motion-safe:animate-fade-up">
                  <span
                    className="block font-serif text-6xl font-semibold leading-none"
                    style={{ color: lineColor(active) }}
                  >
                    {current.step}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{current.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">{current.description}</p>
                </div>
              </div>
            </div>

            {/* Tap zones: left half = previous, right half = next. Real buttons, so keyboards work. */}
            <button
              type="button"
              aria-label="Previous step"
              onClick={tap(-1)}
              {...hold}
              className="group absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-start pl-3 outline-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
            >
              <Chevron side="left" />
            </button>
            <button
              type="button"
              aria-label="Next step"
              onClick={tap(1)}
              {...hold}
              className="group absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-end pr-3 outline-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
            >
              <Chevron side="right" />
            </button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}