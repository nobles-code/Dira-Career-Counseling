// src/components/sections/ApproachHero.tsx
import { approach } from '../../content/approach';
import { approachHeroImage } from '../../content/imagery';
import Container from '../ui/Container';

// Slow top-to-bottom fade: each line starts 600ms after the previous one.
const delay = (line: number) => ({ animationDelay: `${line * 600}ms` });

export default function ApproachHero() {
  return (
    <section className="relative isolate flex min-h-[26rem] items-center overflow-hidden bg-navy py-20 text-white md:min-h-[32rem] md:py-28">
      {/* Decorative photo; the navy section colour shows while it loads. */}
      <img
        src={approachHeroImage.src}
        alt=""
        aria-hidden="true"
        decoding="async"
        style={{ objectPosition: approachHeroImage.position }}
        className="absolute inset-0 -z-20 h-full w-full object-cover motion-safe:animate-settle"
      />
      {/* Flat tint on phones (text spans the width); left-weighted on wider screens so the photo reads on the right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-navy/80 md:bg-transparent md:bg-linear-to-r md:from-navy/95 md:via-navy/75 md:to-navy/25"
      />
      <Container>
        <p
          style={delay(0)}
          className="text-sm font-semibold uppercase tracking-widest text-gold motion-safe:animate-fade-slow"
        >
          {approach.eyebrow}
        </p>
        <h1
          style={delay(1)}
          className="mt-5 max-w-3xl text-4xl font-semibold leading-tight motion-safe:animate-fade-slow sm:text-5xl"
        >
          {approach.heading}
        </h1>
        <p
          style={delay(2)}
          className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-white/90 motion-safe:animate-fade-slow sm:text-2xl"
        >
          {approach.highlight}
        </p>
      </Container>
    </section>
  );
}