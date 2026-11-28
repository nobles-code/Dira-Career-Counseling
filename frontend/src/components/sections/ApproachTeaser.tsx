// src/components/sections/ApproachTeaser.tsx
import type { CSSProperties } from 'react';
import { principles } from '../../content/approach';
import { approachQuotes } from '../../content/approachQuotes';
import { approachTeaser } from '../../content/home';
import { site } from '../../content/site';
import { useMarquee } from '../../hooks/useMarquee';
import ButtonLink from '../ui/ButtonLink';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';

// Each card has its own starting hue (--h). The shared --s (set by useMarquee) turns
// every hue around the colour wheel as the row moves, so colours travel with it.
const edge =
  'linear-gradient(180deg, oklch(0.76 0.15 calc(var(--h) + var(--s, 0))), oklch(0.56 0.19 calc(var(--h) + 70 + var(--s, 0))))';
const wash =
  'linear-gradient(90deg, oklch(0.76 0.15 calc(var(--h) + var(--s, 0)) / 0.14), transparent 60%)';

function QuoteIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-gold">
      <path d="M9.4 5C5.8 6.6 3.5 9.7 3.5 13.6V19h6.3v-6H6.6c.2-2.2 1.5-3.9 3.7-5.1L9.4 5zm10 0c-3.6 1.6-5.9 4.7-5.9 8.6V19h6.3v-6h-3.2c.2-2.2 1.5-3.9 3.7-5.1L19.4 5z" />
    </svg>
  );
}

interface CardProps {
  index: number;
}

function PrincipleCard({ index }: CardProps) {
  const principle = principles[index];
  const quote = approachQuotes[index];
  const hue = (200 + index * 95) % 360;

  return (
    <li style={{ '--h': hue } as CSSProperties} className="flex w-[min(82vw,24rem)] shrink-0">
      <article className="relative flex w-full flex-col overflow-hidden rounded-2xl bg-white p-6 pl-9 shadow-sm transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-xl">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-2" style={{ background: edge }} />
        <span aria-hidden="true" className="absolute inset-0" style={{ background: wash }} />

        <div className="relative flex items-center gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold text-white"
            style={{ background: edge }}
          >
            {principle.step}
          </span>
          <h3 className="text-xl font-semibold">{principle.title}</h3>
        </div>
        <p className="relative mt-4 text-sm leading-relaxed text-navy/80">{principle.description}</p>

        {quote && (
          <figure className="relative mt-auto border-t border-navy/10 pt-5">
            <QuoteIcon />
            <blockquote className="mt-2">
              <p className="font-serif text-base italic leading-relaxed text-navy">{quote.text}</p>
            </blockquote>
            <figcaption className="mt-3 text-xs font-semibold uppercase tracking-widest text-navy/60">
              {quote.author ?? site.name}
            </figcaption>
          </figure>
        )}
      </article>
    </li>
  );
}

export default function ApproachTeaser() {
  // speed: resting drift in px/second. Only sideways pulls on the row itself change it.
  const { viewportRef, trackRef, setRef } = useMarquee({ speed: 32 });
  const indexes = principles.map((_, i) => i);

  return (
    <section className="relative overflow-hidden bg-mist py-20 md:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">{approachTeaser.heading}</h2>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" />
          <p className="mt-5 text-lg leading-relaxed text-navy/85">{approachTeaser.body}</p>
          <ButtonLink to={approachTeaser.cta.to} variant="secondary" className="mt-8">
            {approachTeaser.cta.label}
          </ButtonLink>
        </Reveal>
      </Container>

      {/* Drifting row. Drag or swipe it either way; it carries your speed, then settles back into its slow drift. */}
      <div
        ref={viewportRef}
        className="mt-12 cursor-grab touch-pan-y select-none overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] active:cursor-grabbing motion-reduce:hidden"
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          <ol ref={setRef} className="flex shrink-0 gap-6 pr-6">
            {indexes.map((i) => (
              <PrincipleCard key={i} index={i} />
            ))}
          </ol>
          {/* Identical copy so the loop has no seam; hidden from screen readers. */}
          <ol aria-hidden="true" className="flex shrink-0 gap-6 pr-6">
            {indexes.map((i) => (
              <PrincipleCard key={i} index={i} />
            ))}
          </ol>
        </div>
      </div>

      {/* Reduced-motion version: nothing moves, everything is readable at once. */}
      <Container className="mt-12 hidden motion-reduce:block">
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [&>li]:w-auto">
          {indexes.map((i) => (
            <PrincipleCard key={i} index={i} />
          ))}
        </ol>
      </Container>
    </section>
  );
}