// src/components/sections/ServiceTrail.tsx
import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../../content/services';
import { contact } from '../../content/site';
import { whatsappUrl } from '../../lib/contact';
import type { Service } from '../../types/content';
import CompassMark from '../ui/CompassMark';
import ButtonLink from '../ui/ButtonLink';
import Container from '../ui/Container';
import ServiceGlyph from '../ui/ServiceGlyph';
import { reducedMotion, useInView } from '../ui/Typewriter';

// Accent per stop: `color` paints the pin, bars and icon tile; `ink` is the readable number colour on top of it.
const ACCENTS = [
  { color: 'var(--color-gold)', ink: 'var(--color-navy)' },
  { color: 'var(--color-teal)', ink: '#fff' },
  { color: 'var(--color-navy)', ink: '#fff' },
  { color: 'var(--color-gold)', ink: 'var(--color-navy)' },
  { color: 'var(--color-teal-dark)', ink: '#fff' },
  { color: 'var(--color-navy)', ink: '#fff' },
];

// The compass rides the line this far down the screen (0.5 = middle); PIN_Y is where a pin sits inside its stop.
const MARKER = 0.5;
const PIN_Y = 48;

const dots: CSSProperties = {
  backgroundImage: 'radial-gradient(color-mix(in srgb, var(--color-navy) 14%, transparent) 1.2px, transparent 1.2px)',
  backgroundSize: '22px 22px',
  maskImage: 'linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)',
  WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)',
};
const track: CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(to bottom, color-mix(in srgb, var(--color-navy) 28%, transparent) 0 6px, transparent 6px 14px)',
};

const QUIET =
  'rounded text-sm font-semibold text-teal-dark hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';

function Stop({ service, index }: { service: Service; index: number }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const { color, ink } = ACCENTS[index % ACCENTS.length];
  const chat = contact.whatsapp ? whatsappUrl(contact.whatsapp, service.enquiry) : null;
  // The first sentence leads; the rest follow one by one, which breaks up the longer summaries.
  const [lead, ...rest] = service.summary.split(/(?<=[.!?])\s+/);
  const solo = rest.length === 0;
  const reveal = seen ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0';
  const tick = 'border-l-2 border-(--accent) pl-4 leading-relaxed text-navy/80';

  return (
    <li
      id={service.id}
      data-stop
      data-reached="false"
      style={{ '--accent': color, '--ink': ink } as CSSProperties}
      className="group grid scroll-mt-32 grid-cols-[1.75rem_1fr] gap-x-3 pb-10 last:pb-0 md:scroll-mt-36 md:grid-cols-[1fr_3rem_1fr] md:gap-x-8 md:pb-16"
    >
      <div className="col-start-1 row-start-1 flex justify-center pt-[2.1rem] md:col-start-2 md:pt-11">
        <span className="relative grid h-7 w-7 place-items-center rounded-full border-2 border-(--accent) bg-white text-xs font-bold text-navy transition-[transform,background-color,color] duration-500 group-data-[reached=true]:scale-110 group-data-[reached=true]:bg-(--accent) group-data-[reached=true]:text-(--ink) md:h-10 md:w-10 md:text-sm">
          {index + 1}
          {/* One ripple the moment the compass reaches the pin */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-(--accent) motion-safe:group-data-[reached=true]:animate-[ping_1s_ease-out_1_forwards]"
          />
        </span>
      </div>

      <div
        ref={ref}
        className={`relative col-start-2 row-start-1 rounded-3xl bg-white p-5 pt-6 shadow-lg ring-1 ring-navy/5 md:p-8 ${
          index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-3'
        }`}
      >
        <span aria-hidden="true" className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-(--accent)" />
        <div className="flex items-start justify-between">
          <span
            className="grid h-14 w-14 place-items-center rounded-2xl text-navy md:h-16 md:w-16"
            style={{ background: 'color-mix(in srgb, var(--accent) 18%, white)' }}
          >
            <ServiceGlyph id={service.id} drawn={seen} className="h-9 w-9 md:h-10 md:w-10" />
          </span>
          <span
            aria-hidden="true"
            className="font-serif text-5xl font-semibold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--accent)] md:text-6xl"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h2 className="mt-5 text-2xl font-semibold">{service.title}</h2>
        <p
          className={`mt-4 ${solo ? tick : 'font-serif text-lg leading-snug text-navy md:text-xl'} ${reveal}`}
          style={{ animationDelay: '200ms' }}
        >
          {lead}
        </p>
        {!solo && (
          <div className="mt-4 space-y-3">
            {rest.map((sentence, i) => (
              <p key={sentence} className={`${tick} ${reveal}`} style={{ animationDelay: `${400 + i * 250}ms` }}>
                {sentence}
              </p>
            ))}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink to={chat ?? '/contact'}>{service.ctaLabel}</ButtonLink>
          {chat && (
            <Link to="/contact" className={QUIET}>
              Other ways to reach us
            </Link>
          )}
          <Link to="/#audiences" className={QUIET}>
            ← Who we work with
          </Link>
        </div>
      </div>
    </li>
  );
}

export default function ServiceTrail() {
  const wrap = useRef<HTMLDivElement>(null);

  // Scroll drives everything. --p (0..1) is written straight to the DOM, so scrolling never re-renders React;
  // the fill height, compass position and spin all read it in CSS.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const stops = el.querySelectorAll<HTMLElement>('[data-stop]');
    if (reducedMotion()) {
      el.style.setProperty('--p', '1');
      stops.forEach((s) => (s.dataset.reached = 'true'));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * MARKER;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (line - box.top) / box.height));
      el.style.setProperty('--p', p.toFixed(4));
      stops.forEach((s) => (s.dataset.reached = String(s.getBoundingClientRect().top + PIN_Y < line)));
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  return (
    <section aria-label="Our services" className="relative isolate bg-mist">
      <div aria-hidden="true" className="absolute inset-0 -z-10" style={dots} />
      <Container className="py-16 md:py-24">
        <div ref={wrap} className="relative">
          {/* The trail: dotted track, gold-to-teal fill, start and end dots */}
          <div aria-hidden="true" className="absolute inset-y-0 left-3.5 w-0.5 -translate-x-1/2 md:left-1/2">
            <div className="absolute inset-0" style={track} />
            <div
              className="absolute inset-x-0 top-0 rounded-full bg-linear-to-b from-gold to-teal"
              style={{ height: 'calc(var(--p, 0) * 100%)' }}
            />
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
            <span className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-teal" />
          </div>

          {/* The compass: rides the trail at your reading position and spins as it travels */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 z-20 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
            style={{ top: 'calc(var(--p, 0) * 100%)' }}
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-white text-teal-dark shadow-lg ring-2 ring-gold md:h-12 md:w-12">
              <div style={{ transform: 'rotate(calc(var(--p, 0) * 1080deg))' }}>
                <CompassMark className="h-6 w-6 md:h-8 md:w-8" />
              </div>
            </div>
          </div>

          <ol>
            {services.map((service, i) => (
              <Stop key={service.id} service={service} index={i} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
