// src/components/sections/ApproachIntro.tsx
import { approach, helps } from '../../content/approach';
import Container from '../ui/Container';
import { bodyText, Compass, Enter, IconCard, useSeen, type IconName, type Tone } from './ApproachBits';

// Same order as `helps` in approach.ts. Tones make a checkerboard on the 3-column layout.
const HELP_ICONS: IconName[] = ['person', 'search', 'signpost', 'flag', 'stairs'];
const HELP_TONES: Tone[] = ['navy', 'white', 'teal', 'white', 'navy'];

const MARKED = 'intentional, informed and meaningful';
const GOLD = 'color-mix(in srgb, var(--color-gold) 45%, transparent)';

function Quote() {
  const [ref, seen] = useSeen<HTMLQuoteElement>(0.5);
  return (
    <blockquote ref={ref} className="relative isolate pl-6">
      <Compass className="absolute -right-4 -top-12 -z-10 h-40 w-40 text-teal/10 motion-safe:animate-swing" />
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1 origin-top rounded-full bg-gold transition-transform duration-1000 motion-reduce:transition-none ${seen ? 'scale-y-100' : 'scale-y-0'}`}
      />
      <p className="font-serif text-2xl leading-snug text-teal-dark">
        A compass does not choose the road. It helps you find yours.
      </p>
    </blockquote>
  );
}

// Highlighter stroke sweeps under the key phrase once the line is on screen.
function Closing() {
  const [ref, seen] = useSeen<HTMLParagraphElement>(0.6);
  const [before, after] = approach.closing.split(MARKED);
  return (
    <p ref={ref} className="mt-10 max-w-3xl font-serif text-2xl leading-snug text-teal-dark">
      {after === undefined ? (
        approach.closing
      ) : (
        <>
          {before}
          <span
            style={{
              backgroundImage: `linear-gradient(${GOLD}, ${GOLD})`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: '0 90%',
              backgroundSize: `${seen ? 100 : 0}% 45%`,
              boxDecorationBreak: 'clone',
            }}
            className="transition-[background-size] delay-500 duration-1000 motion-reduce:transition-none"
          >
            {MARKED}
          </span>
          {after}
        </>
      )}
    </p>
  );
}

export default function ApproachIntro() {
  return (
    <>
      <section className="py-16 md:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-5 lg:gap-14">
          <div className={`space-y-5 lg:col-span-3 ${bodyText}`}>
            {approach.body.map((paragraph, i) => (
              <Enter key={paragraph} kind="swing" from="left" delay={i * 150}>
                <p>{paragraph}</p>
              </Enter>
            ))}
          </div>
          <Enter kind="swing" from="right" delay={200} className="lg:col-span-2">
            <Quote />
          </Enter>
        </Container>
      </section>

      <section className="bg-mist py-16 md:py-20">
        <Container>
          <Enter kind="swing" from="left">
            <h2 className="text-3xl font-semibold">{approach.helpHeading}</h2>
          </Enter>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helps.map((item, index) => (
              <li key={item.title}>
                <IconCard
                  icon={HELP_ICONS[index] ?? 'person'}
                  item={item}
                  index={index}
                  tone={HELP_TONES[index] ?? 'white'}
                />
              </li>
            ))}
          </ul>
          <Enter kind="swing" from="right">
            <Closing />
          </Enter>
        </Container>
      </section>
    </>
  );
}