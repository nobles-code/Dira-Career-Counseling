// src/components/sections/PartnerCircle.tsx
import { useEffect, useState, type CSSProperties } from 'react';
import { partner, partnerEnquiry, partnerRoles } from '../../content/partner';
import { contact } from '../../content/site';
import { whatsappUrl } from '../../lib/contact';
import ButtonLink from '../ui/ButtonLink';
import CompassMark from '../ui/CompassMark';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import { GLYPHS, GlyphStrokes } from '../ui/ServiceGlyph';
import { reducedMotion, useInView } from '../ui/Typewriter';

const RADIUS = 36; // how far the nodes sit from the centre, in % of the circle box
const CYCLE_MS = 4500;

// Briefcase and globe are new; the others reuse the service icons. Keyed by the partner type's text,
// with the globe as the fallback if a type is ever renamed.
const BRIEFCASE = ['M8 20H56V50H8z', 'M24 20V13H40V20', 'M8 34H56', 'M29 31H35V37H29z'];
const GLOBE = ['M32 6a26 26 0 1 0 0 52a26 26 0 1 0 0-52z', 'M6 32H58', 'M32 6C20 18 20 46 32 58', 'M32 6C44 18 44 46 32 58'];
const PATHS: Record<string, string[]> = {
  Families: GLYPHS['parent-education'],
  Schools: GLYPHS['school-programmes'],
  Employers: BRIEFCASE,
  Mentors: GLYPHS['personal-development'],
  'Community organisations': GLYPHS['community-outreach'],
  'Development partners': GLOBE,
};

// Colour per node: `color` fills it when active, `ink` is the readable icon colour on top of that fill.
const NODES = [
  { color: 'var(--color-gold)', ink: 'var(--color-navy)' },
  { color: 'var(--color-teal)', ink: '#fff' },
  { color: 'var(--color-navy)', ink: '#fff' },
  { color: 'var(--color-gold)', ink: 'var(--color-navy)' },
  { color: 'var(--color-teal-dark)', ink: '#fff' },
  { color: 'var(--color-navy)', ink: '#fff' },
];

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';

const pointAt = (i: number, n: number) => {
  const angle = ((-90 + (360 / n) * i) * Math.PI) / 180;
  return { x: 50 + RADIUS * Math.cos(angle), y: 50 + RADIUS * Math.sin(angle) };
};

export default function PartnerCircle() {
  const types = partner.partnerTypes;
  const whatsapp = contact.whatsapp;
  const [ref, seen] = useInView<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const still = reducedMotion();
  const points = types.map((_, i) => pointAt(i, types.length));
  const type = types[active];
  const node = NODES[active % NODES.length];

  // Cycles by itself until the visitor takes over; a resting mouse does not stop it.
  useEffect(() => {
    if (!auto || still) return;
    const t = setInterval(() => setActive((a) => (a + 1) % types.length), CYCLE_MS);
    return () => clearInterval(t);
  }, [auto, still, types.length]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <Container as="section" className="py-14 md:py-20">
      <Reveal>
        <h2 className="text-3xl font-semibold">Who We Partner With</h2>
        {whatsapp && (
          <p className="mt-3 max-w-2xl text-navy/80">
            Choose the option that fits you best and WhatsApp opens with a message ready to send.
          </p>
        )}
      </Reveal>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
        <div ref={ref} className="relative mx-auto mb-12 aspect-square w-full max-w-[34rem]">
          {/* Slow rings, then the lines from each partner into the hub */}
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full text-navy/20 motion-safe:animate-spin [animation-duration:90s]"
          >
            <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="0.6 2" strokeLinecap="round" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="0.6 2.4" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full">
            {points.map((p, i) => (
              <line
                key={types[i]}
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                strokeDasharray={i === active ? undefined : '1 1.4'}
                className="transition-all duration-500"
                style={{
                  stroke: i === active ? 'var(--color-gold)' : 'color-mix(in srgb, var(--color-navy) 25%, transparent)',
                  strokeWidth: i === active ? 0.9 : 0.4,
                }}
              />
            ))}
            {/* A small dot carries "support" along the active line into the hub */}
            {!still && (
              <circle key={active} r="1.6" style={{ fill: 'var(--color-gold)' }}>
                <animateMotion dur="1.8s" repeatCount="indefinite" path={`M${points[active].x} ${points[active].y} L50 50`} />
              </circle>
            )}
          </svg>

          <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-navy text-gold shadow-xl md:h-28 md:w-28">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-gold/50 motion-safe:animate-ping [animation-duration:3s]"
            />
            <CompassMark className="h-14 w-14 motion-safe:animate-swing md:h-16 md:w-16" />
          </div>

          {types.map((t, i) => {
            const on = i === active;
            const c = NODES[i % NODES.length];
            return (
              <div
                key={t}
                className="absolute"
                style={{ left: `${points[i].x}%`, top: `${points[i].y}%`, '--accent': c.color, '--ink': c.ink } as CSSProperties}
              >
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={t}
                  onClick={() => pick(i)}
                  onFocus={() => pick(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}
                  className={`absolute -left-7 -top-7 z-10 grid h-14 w-14 place-items-center rounded-full border-2 border-(--accent) transition duration-500 md:-left-10 md:-top-10 md:h-20 md:w-20 ${FOCUS} ${
                    on ? 'scale-110 bg-(--accent) text-(--ink) shadow-xl' : 'bg-white text-navy hover:scale-105'
                  }`}
                >
                  <GlyphStrokes paths={PATHS[t] ?? GLOBE} drawn={seen} className="h-7 w-7 md:h-10 md:w-10" />
                </button>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-1/2 top-8 w-24 -translate-x-1/2 text-center text-[11px] leading-tight md:top-11 md:w-32 md:text-sm ${
                    on ? 'font-bold text-navy' : 'font-semibold text-navy/70'
                  }`}
                >
                  {t}
                </span>
              </div>
            );
          })}
        </div>

        {/* Announced to screen readers only once the visitor starts choosing, not on every auto-cycle */}
        <div
          key={active}
          aria-live={auto ? 'off' : 'polite'}
          style={{ '--accent': node.color } as CSSProperties}
          className="relative min-h-[16rem] rounded-3xl bg-mist p-6 pt-7 shadow-lg motion-safe:animate-fade-up md:p-8"
        >
          <span aria-hidden="true" className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-(--accent)" />
          <div className="flex items-start justify-between">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-navy">
              <GlyphStrokes paths={PATHS[type] ?? GLOBE} drawn className="h-10 w-10" />
            </span>
            <span
              aria-hidden="true"
              className="font-serif text-6xl font-semibold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--accent)]"
            >
              {String(active + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="mt-5 text-2xl font-semibold">{type}</h3>
          {partnerRoles[type] && <p className="mt-3 text-lg leading-relaxed text-navy/80">{partnerRoles[type]}</p>}
          {whatsapp && (
            <ButtonLink to={whatsappUrl(whatsapp, partnerEnquiry(type))} className="mt-6">
              Start a conversation
            </ButtonLink>
          )}
        </div>
      </div>
    </Container>
  );
}