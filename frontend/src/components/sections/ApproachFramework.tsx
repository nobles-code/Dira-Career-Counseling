// src/components/sections/ApproachFramework.tsx
import type { CSSProperties } from 'react';
import { framework, frameworkStages } from '../../content/approach';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import {
  Compass,
  DeepCard,
  Dot,
  Enter,
  TONES,
  useScrollProgress,
  useSeen,
  type Tone,
} from './ApproachBits';

type StageData = (typeof frameworkStages)[number];

// [accent, ink] per stage colour the trail pin; ink is the number on a filled pin.
const ACCENTS: [string, string][] = [
  ['var(--color-gold)', 'var(--color-navy)'],
  ['var(--color-teal)', '#fff'],
  ['var(--color-navy)', '#fff'],
  ['var(--color-teal-dark)', '#fff'],
];
const STAGE_TONES: Tone[] = ['navy', 'teal', 'navy', 'teal'];

function Stage({
  stage,
  accent,
  tone,
  flip,
}: {
  stage: StageData;
  accent: [string, string];
  tone: Tone;
  flip: boolean;
}) {
  const [ref, seen] = useSeen<HTMLLIElement>(0.15);
  const t = TONES[tone];
  return (
    <li
      ref={ref}
      style={{ '--accent': accent[0], '--ink': accent[1] } as CSSProperties}
      className="relative"
    >
      {/* Pin sits on the trail: the box is as wide as the list padding, so its centre is the trail line. */}
      <div
        aria-hidden="true"
        className="absolute -left-14 top-7 z-10 flex w-14 justify-center md:-left-20 md:w-20"
      >
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-(--accent) font-semibold transition duration-500 motion-reduce:transition-none ${seen ? 'scale-110 bg-(--accent) text-(--ink)' : 'bg-white text-navy'}`}
        >
          {stage.step}
        </span>
      </div>
      <Enter from={flip ? 'right' : 'left'} threshold={0.1}>
        <DeepCard
          tone={tone}
          zoom="motion-safe:hover:scale-[1.015]"
          className="border-l-8 border-l-gold"
        >
          <div className="grid gap-6 p-7 lg:grid-cols-3 lg:gap-10 lg:p-9">
            <Enter kind="swing" from="left" delay={250}>
              <span aria-hidden="true" className="font-serif text-6xl font-semibold text-gold/60">
                {stage.step}
              </span>
              <h3 className={`mt-2 text-2xl font-semibold uppercase tracking-wide ${t.title}`}>
                {stage.title}
              </h3>
              <p className="mt-1 font-medium text-gold">{stage.tagline}</p>
            </Enter>
            <Enter kind="swing" from="right" delay={400} className="lg:col-span-2">
              <div className={`space-y-4 text-lg leading-relaxed ${t.text}`}>
                {stage.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-6 font-semibold text-white">{stage.listHeading}</p>
              <ul className="mt-3 space-y-2 text-white/90">
                {stage.points.map((point, i) => (
                  <li
                    key={point}
                    style={{ transitionDelay: `${700 + i * 120}ms` }}
                    className={`flex items-start gap-3 transition duration-500 motion-reduce:transition-none ${seen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                  >
                    <Dot />
                    {point}
                  </li>
                ))}
              </ul>
            </Enter>
          </div>
        </DeepCard>
      </Enter>
    </li>
  );
}

export default function ApproachFramework() {
  const trail = useScrollProgress<HTMLOListElement>();
  return (
    <section id="framework" className="py-16 md:py-20">
      <Container>
        <Enter kind="swing" from="left">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-dark">
            {framework.eyebrow}
          </p>
          <SectionHeading heading={framework.heading} intro={framework.intro} />
        </Enter>
        {/* flex + gap (not space-y) so the absolute trail layers do not pick up margins. */}
        <ol ref={trail} className="relative mt-12 flex flex-col gap-8 pl-14 md:pl-20">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-7 w-0.5 -translate-x-1/2 bg-navy/10 md:left-10"
          />
          <span
            aria-hidden="true"
            style={{ height: 'calc(var(--p, 0) * 100%)' }}
            className="absolute left-7 top-0 w-0.5 -translate-x-1/2 bg-linear-to-b from-gold to-teal md:left-10"
          />
          <span
            aria-hidden="true"
            style={{ top: 'calc(var(--p, 0) * 100%)' }}
            className="absolute left-7 z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-navy/10 bg-white text-teal-dark shadow-md md:left-10"
          >
            <Compass className="h-6 w-6 [transform:rotate(calc(var(--p,0)_*_720deg))] motion-reduce:transform-none" />
          </span>
          {frameworkStages.map((stage, i) => (
            <Stage
              key={stage.step}
              stage={stage}
              accent={ACCENTS[i % ACCENTS.length]}
              tone={STAGE_TONES[i % STAGE_TONES.length]}
              flip={i % 2 === 1}
            />
          ))}
        </ol>
      </Container>
    </section>
  );
}