// src/components/sections/ApproachClose.tsx
import { gains, inclusiveApproach } from '../../content/approach';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { DeepCard, Enter, IconCard, TONES, type IconName, type Tone } from './ApproachBits';

// Same order as `gains.items` in approach.ts.
const GAIN_ICONS: IconName[] = ['person', 'book', 'signpost', 'flag', 'list', 'stairs'];
const GAIN_TONES: Tone[] = ['navy', 'white', 'teal', 'white', 'navy', 'white'];
const INCLUSIVE_TONES: Tone[] = ['navy', 'white', 'teal'];
const INCLUSIVE_FROM = ['left', 'up', 'right'] as const;

export function Inclusive() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <Enter kind="swing" from="left">
          <SectionHeading heading={inclusiveApproach.heading} />
          <p className="mt-8 max-w-3xl font-serif text-2xl leading-snug text-teal-dark">
            {inclusiveApproach.lead}
          </p>
        </Enter>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {inclusiveApproach.body.map((paragraph, index) => {
            const tone = INCLUSIVE_TONES[index % INCLUSIVE_TONES.length];
            return (
              <Enter key={paragraph} from={INCLUSIVE_FROM[index % 3]} delay={index * 120} className="h-full">
                <DeepCard tone={tone} className="p-7">
                  <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-gold" />
                  <p className={`mt-5 text-lg leading-relaxed ${TONES[tone].text}`}>{paragraph}</p>
                </DeepCard>
              </Enter>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function Gains() {
  return (
    <section className="bg-mist py-16 md:py-20">
      <Container>
        <Enter kind="swing" from="left">
          <SectionHeading heading={gains.heading} intro={gains.intro} />
        </Enter>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gains.items.map((item, index) => (
            <li key={item.title}>
              <IconCard
                icon={GAIN_ICONS[index] ?? 'person'}
                item={item}
                index={index}
                tone={GAIN_TONES[index] ?? 'white'}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function ClosingStatement() {
  return (
    <Container as="section" className="py-16 text-center md:py-20">
      <Enter from="up" threshold={0.4}>
        <span className="mx-auto block h-1 w-12 rounded-full bg-gold" />
        <p className="mx-auto mt-6 max-w-3xl font-serif text-2xl leading-relaxed">{gains.closing}</p>
      </Enter>
    </Container>
  );
}