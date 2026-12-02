// src/components/sections/PartnerPledge.tsx
import { Link } from 'react-router-dom';
import { partner, partnerOutcomes } from '../../content/partner';
import ButtonLink from '../ui/ButtonLink';
import Container from '../ui/Container';
import { reducedMotion, Typewriter, useInView } from '../ui/Typewriter';

const QUIET =
  'rounded text-sm font-semibold text-teal-dark hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';
const HIGHLIGHT =
  'linear-gradient(color-mix(in srgb, var(--color-gold) 60%, transparent), color-mix(in srgb, var(--color-gold) 60%, transparent))';
const DOTS = [
  'var(--color-gold)',
  'var(--color-teal)',
  'var(--color-navy)',
  'var(--color-gold)',
  'var(--color-teal-dark)',
  'var(--color-navy)',
];
// Words of the closing line that get the teal emphasis.
const EMPHASIS = /^(clarity|purposeful|action)/i;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Underlines the key phrases like a highlighter pen, one after another, once the paragraph is in view.
function Marked({ text, phrases, on }: { text: string; phrases: string[]; on: boolean }) {
  const delay = (phrase: string) => (reducedMotion() ? 0 : 400 + phrases.indexOf(phrase) * 600);
  const parts = text.split(new RegExp(`(${phrases.map(escapeRe).join('|')})`));
  return (
    <>
      {parts.map((part, i) =>
        phrases.includes(part) ? (
          <mark
            key={i}
            className="bg-transparent bg-no-repeat text-inherit transition-[background-size] duration-1000 ease-out motion-reduce:transition-none"
            style={{
              backgroundImage: HIGHLIGHT,
              backgroundPosition: '0 92%',
              backgroundSize: on ? '100% 0.4em' : '0% 0.4em',
              transitionDelay: `${delay(part)}ms`,
            }}
          >
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function PartnerPledge({ chat }: { chat: string | null }) {
  const [leadRef, leadSeen] = useInView<HTMLDivElement>();
  const [textRef, textSeen] = useInView<HTMLDivElement>();
  // The body is three sentences: a statement, the list of partners, and what together we can do.
  const [lead, ...rest] = partner.body.split(/(?<=[.!?])\s+/);
  const last = rest.pop() ?? '';
  const middle = rest.join(' ');

  return (
    <section className="bg-mist">
      <Container className="grid gap-10 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div ref={leadRef} className="border-l-4 border-gold pl-6 md:pl-8">
          <p className="font-serif text-3xl leading-snug md:text-4xl">
            <Typewriter text={lead} active={leadSeen} />
          </p>
        </div>
        <div ref={textRef} className="space-y-5 text-lg leading-relaxed text-navy/85">
          {middle && <p>{middle}</p>}
          <p>
            <Marked text={last} phrases={partnerOutcomes} on={textSeen} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-span-2">
          <ButtonLink to={chat ?? '/contact'}>Start a partnership conversation</ButtonLink>
          {chat && (
            <Link to="/contact" className={QUIET}>
              Other ways to reach us
            </Link>
          )}
          <Link to="/services" className={QUIET}>
            Explore our services
          </Link>
          <Link to="/about#inclusion" className={QUIET}>
            Our commitment to inclusion
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function PartnerClosing() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const words = partner.closingLine.split(' ');

  return (
    <Container as="section" className="py-16 text-center md:py-24">
      <div ref={ref}>
        {/* Six partners, spread apart, slide together into a chain */}
        <div
          aria-hidden="true"
          className={`flex justify-center transition-[gap] duration-1000 ease-out motion-reduce:transition-none ${
            seen ? 'gap-1' : 'gap-8'
          }`}
        >
          {DOTS.map((color, i) => (
            <span key={i} className="h-4 w-4 rounded-full" style={{ background: color }} />
          ))}
        </div>
        <p className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-[0.35em] font-serif text-2xl leading-relaxed md:text-3xl">
          <span className="sr-only">{partner.closingLine}</span>
          {words.map((word, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`${seen ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'} ${
                EMPHASIS.test(word) ? 'text-teal-dark' : ''
              }`}
              style={{ animationDelay: `${300 + i * 110}ms` }}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </Container>
  );
}