// src/components/sections/ApproachWork.tsx
import { guidanceAndCounselling, howWeWork, journey, parents } from '../../content/approach';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import {
  bodyText,
  DeepCard,
  DrawIcon,
  Enter,
  ICONS,
  TONES,
  useScrollProgress,
  useSeen,
  type Tone,
} from './ApproachBits';

const JOURNEY_TONES: Tone[] = ['navy', 'white', 'teal', 'white', 'navy'];

function JourneyStep({ step, index }: { step: (typeof journey)[number]; index: number }) {
  const [ref, seen] = useSeen<HTMLLIElement>(0.4);
  const tone = JOURNEY_TONES[index % JOURNEY_TONES.length];
  const t = TONES[tone];
  return (
    <li ref={ref} className="flex min-w-[16rem] shrink-0 snap-start flex-col lg:min-w-0">
      <span
        style={{ transitionDelay: `${index * 100}ms` }}
        className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold font-semibold transition duration-500 motion-reduce:transition-none ${seen ? 'bg-gold text-navy' : 'bg-white text-navy'}`}
      >
        {step.step}
      </span>
      <Enter from="up" delay={index * 120} className="mt-4 flex-1">
        <DeepCard tone={tone} className="p-6">
          <h4 className={`text-lg font-semibold ${t.title}`}>{step.title}</h4>
          <p className={`mt-3 text-sm leading-relaxed ${t.text}`}>{step.description}</p>
        </DeepCard>
      </Enter>
    </li>
  );
}

export function HowWeWork() {
  const rail = useScrollProgress<HTMLOListElement>();
  return (
    <section className="bg-mist py-16 md:py-20">
      <Container>
        <Enter kind="swing" from="left">
          <h2 className="text-3xl font-semibold sm:text-4xl">{howWeWork.heading}</h2>
          <p className="mt-3 font-serif text-2xl text-teal-dark">{howWeWork.tagline}</p>
        </Enter>
        <div className={`mt-8 max-w-3xl space-y-5 ${bodyText}`}>
          {howWeWork.body.map((paragraph, i) => (
            <Enter key={paragraph} kind="swing" from="right" delay={i * 120}>
              <p>{paragraph}</p>
            </Enter>
          ))}
        </div>
        <Enter kind="swing" from="left">
          <h3 className="mt-14 text-2xl font-semibold">{howWeWork.journeyHeading}</h3>
        </Enter>
        {/* Swipeable row on phones; five columns joined by a filling gold rail on desktop.
            Side padding on phones keeps the hover zoom from being clipped by the scroll container. */}
        <ol
          ref={rail}
          className="relative mt-8 flex snap-x gap-4 overflow-x-auto px-2 pb-8 pt-3 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-0"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-5 hidden h-0.5 bg-navy/10 lg:block" />
          <span
            aria-hidden="true"
            style={{ width: 'calc(var(--p, 0) * 100%)' }}
            className="absolute left-0 top-5 hidden h-0.5 bg-gold lg:block"
          />
          {journey.map((step, index) => (
            <JourneyStep key={step.step} step={step} index={index} />
          ))}
        </ol>
        <Enter kind="swing" from="right">
          <p className={`mt-8 max-w-3xl ${bodyText}`}>{howWeWork.note}</p>
        </Enter>
      </Container>
    </section>
  );
}

const GUIDANCE = [
  { ...guidanceAndCounselling.guidance, tone: 'navy' as Tone, from: 'left' as const },
  { ...guidanceAndCounselling.counselling, tone: 'teal' as Tone, from: 'right' as const },
];

export function Guidance() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.5);
  return (
    <section className="py-16 md:py-20">
      <Container>
        <Enter kind="swing" from="left">
          <SectionHeading
            heading={guidanceAndCounselling.heading}
            intro={guidanceAndCounselling.intro}
          />
        </Enter>
        <div ref={ref} className="relative mt-12 grid gap-6 md:grid-cols-2">
          {GUIDANCE.map((item, index) => (
            <Enter key={item.title} from={item.from} delay={index * 140} className="h-full">
              <DeepCard
                tone={item.tone}
                zoom="motion-safe:hover:scale-[1.02]"
                className="p-8"
              >
                <Enter kind="swing" from={item.from} delay={300}>
                  <h3 className={`text-2xl font-semibold ${TONES[item.tone].title}`}>{item.title}</h3>
                  <p className={`mt-4 text-lg leading-relaxed ${TONES[item.tone].text}`}>{item.body}</p>
                </Enter>
              </DeepCard>
            </Enter>
          ))}
          {/* Two linked circles on the seam: the two services work together. Tablet and up; cards stack on phones. */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-30 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg md:flex"
          >
            <DrawIcon paths={ICONS.link} seen={seen} delay={500} className="h-10 w-10 text-teal-dark" />
          </div>
        </div>
        <Enter kind="swing" from="right">
          <p className={`mt-8 max-w-3xl ${bodyText}`}>{guidanceAndCounselling.complement}</p>
          <p className="mt-4 max-w-3xl text-navy/70">{guidanceAndCounselling.referral}</p>
        </Enter>
      </Container>
    </section>
  );
}

export function Parents() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  return (
    <section id="parents" className="bg-mist py-16 md:py-20">
      <Container className="grid gap-12 lg:grid-cols-5">
        <Enter kind="swing" from="left" className="lg:col-span-2">
          <h2 className="text-3xl font-semibold">{parents.heading}</h2>
          <p className="mt-4 font-serif text-2xl leading-snug text-teal-dark">{parents.tagline}</p>
        </Enter>
        <div className="lg:col-span-3">
          <div className={`space-y-5 ${bodyText}`}>
            {parents.body.map((paragraph, i) => (
              <Enter key={paragraph} kind="swing" from="right" delay={i * 120}>
                <p>{paragraph}</p>
              </Enter>
            ))}
          </div>
          <Enter from="up" className="mt-8">
            <div ref={ref}>
              <DeepCard tone="navy" zoom="motion-safe:hover:scale-[1.02]" className="p-8">
                <p className="font-semibold text-white">{parents.listHeading}</p>
                <ul className="mt-4 space-y-3 text-white/90">
                  {parents.points.map((point, i) => (
                    <li key={point} className="flex items-start gap-3">
                      <DrawIcon
                        paths={ICONS.check}
                        seen={seen}
                        delay={400 + i * 200}
                        weight={7}
                        className="mt-1 h-5 w-5 shrink-0 text-gold"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </DeepCard>
            </div>
          </Enter>
          <Enter kind="swing" from="right">
            <p className={`mt-8 ${bodyText}`}>{parents.closing}</p>
          </Enter>
        </div>
      </Container>
    </section>
  );
}