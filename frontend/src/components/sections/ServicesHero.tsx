// src/components/sections/ServicesHero.tsx
import { useEffect, useRef, useState } from 'react';
import { contact } from '../../content/site';
import { servicesHeroImages } from '../../content/imagery';
import { services, servicesIntro } from '../../content/services';
import { whatsappUrl } from '../../lib/contact';
import ButtonLink from '../ui/ButtonLink';
import Container from '../ui/Container';
import { reducedMotion } from '../ui/Typewriter';

const INTERVAL_MS = 9000;
const SWIPE_PX = 50;
// Each line fades in STEP ms after the one above it; all wait BASE ms so the new image lands first.
const BASE = 400;
const STEP = 600;

// The hero shows only the first sentence; the full text lives in the service's own section below.
const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

const slides = [
  { id: 'intro' as const, title: servicesIntro.heading, body: servicesIntro.body, label: 'Get in Touch', to: '/contact' },
  ...services.map((s) => {
    const chat = contact.whatsapp ? whatsappUrl(contact.whatsapp, s.enquiry) : null;
    return { id: s.id, title: s.title, body: firstSentence(s.summary), label: s.ctaLabel, to: chat ?? '/contact' };
  }),
];

const fade = (line: number) => ({ animationDelay: `${BASE + line * STEP}ms` });

export default function ServicesHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const still = reducedMotion();
  // Only the pause button and keyboard focus stop it; a resting mouse must not.
   const moving = !still && !paused && !focused;

  const go = (i: number) => setActive(((i % count) + count) % count);

  // A fresh timeout per slide, so tapping a dot restarts the full interval.
  useEffect(() => {
    if (!moving) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % count), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [moving, active, count]);

  const slide = slides[active];
  const Heading = active === 0 ? 'h1' : 'h2';
  const intro = active === 0;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Our services"
      className="relative isolate flex min-h-[42rem] items-center overflow-hidden bg-navy pb-24 pt-16 text-white md:min-h-[38rem] md:py-28"
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > SWIPE_PX) go(active + (dx < 0 ? 1 : -1));
      }}
    >
      {/* Backgrounds: the active image sits at 0, the next waits on the right, the previous just left.
          Everything else is hidden instantly, so a wrap-around never sweeps across the screen. */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-navy">
        {slides.map((s, i) => {
          const offset = (i - active + count) % count;
          const shown = offset === 0 || offset === 1 || offset === count - 1;
          const x = offset === 0 ? 0 : offset === count - 1 ? -100 : 100;
          const { src, position } = servicesHeroImages[s.id];
          return (
            <img
              key={s.id}
              src={src}
              alt=""
              decoding="async"
              loading={i === 0 ? 'eager' : 'lazy'}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-in-out motion-reduce:transition-none"
              style={{ transform: `translateX(${x}%)`, opacity: shown ? 1 : 0, objectPosition: position }}
            />
          );
        })}
        {/* Darker on the text side so the copy stays readable over any photo */}
        <div className="absolute inset-0 bg-linear-to-b from-navy/80 via-navy/60 to-navy/85 md:bg-linear-to-r md:from-navy/90 md:via-navy/60 md:to-navy/15" />
      </div>

      <Container className="relative w-full">
        {/* key restarts the fade for every slide */}
        <div key={active} className="max-w-2xl">
          <Heading
            className="text-4xl font-semibold leading-tight motion-safe:animate-fade-slow sm:text-5xl"
            style={fade(0)}
          >
            {slide.title}
          </Heading>
          <p
            className={`mt-6 text-lg leading-relaxed text-white/85 motion-safe:animate-fade-slow ${
              intro ? '' : 'line-clamp-6 md:line-clamp-none'
            }`}
            style={fade(1)}
          >
            {slide.body}
          </p>
          <div className="mt-8 motion-safe:animate-fade-slow" style={fade(2)}>
            <ButtonLink to={slide.to}>{slide.label}</ButtonLink>
          </div>
        </div>
      </Container>

      <Container className="absolute inset-x-0 bottom-6">
        <div role="group" aria-label="Choose a service" className="flex items-center">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === active ? 'true' : undefined}
              className="group rounded-full p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-500 ${
                  i === active ? 'w-8 bg-gold' : 'w-2 bg-white/50 group-hover:bg-white/80'
                }`}
              />
            </button>
          ))}
          {!still && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              className="ml-3 grid h-8 w-8 place-items-center rounded-full border border-white/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M8 5v14l11-7z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}
              </svg>
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}