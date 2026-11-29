// src/components/sections/AboutPurpose.tsx
import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { mission, values, vision, whoWeServe } from '../../content/about';
import CompassMark from '../ui/CompassMark';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { reducedMotion, Typewriter, useInView } from '../ui/Typewriter';

interface PanelProps {
  item: { heading: string; body: string };
  glyph: string;
  className: string;
}

function Panel({ item, glyph, className }: PanelProps) {
  return (
    <div
      className={`group relative overflow-hidden px-8 py-12 text-white transition-[flex-grow] duration-500 lg:flex-1 lg:px-12 lg:hover:flex-[1.35] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 select-none text-[10rem] leading-none text-white/10"
      >
        {glyph}
      </span>
      <h2 className="relative text-3xl font-semibold">{item.heading}</h2>
      <span className="relative mt-3 block h-1 w-12 rounded-full bg-gold transition-all duration-500 group-hover:w-24" />
      <p className="relative mt-6 font-serif text-xl leading-relaxed sm:text-2xl">{item.body}</p>
    </div>
  );
}

// Vision (where we are going) and Mission (how we get there) as one split panel with a compass on the seam.
// The badge is a flex item between the panels, so it stays on the seam when the layout flips on phones.
export function VisionMission() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col overflow-hidden rounded-3xl shadow-xl lg:flex-row">
            <Panel item={vision} glyph="↑" className="bg-navy" />
            <div className="relative z-10 mx-auto -my-7 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold text-navy shadow-lg ring-4 ring-white lg:-mx-7 lg:my-auto">
              <CompassMark className="h-9 w-9 motion-safe:animate-swing" />
            </div>
            <Panel item={mission} glyph="→" className="bg-teal-dark" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

interface ValueCardProps {
  item: { title: string; description: string };
  index: number;
  open: boolean;
  onDone: () => void;
}

// A card appears when it is in view and the previous card has finished typing.
// Wide screens see all cards at once, so they run strictly one after another; on phones each
// card naturally waits until you scroll to it. Same logic either way.
function ValueCard({ item, index, open, onDone }: ValueCardProps) {
  const [ref, seen] = useInView<HTMLLIElement>();
  const [finished, setFinished] = useState(false);
  const go = seen && open;

  return (
    <li
      ref={ref}
      className={`flex transition duration-500 motion-reduce:transition-none ${
        go ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-white p-7 shadow-sm ring-2 transition motion-safe:hover:-translate-y-1 hover:shadow-lg ${
          go && !finished ? 'ring-gold/60' : 'ring-transparent'
        }`}
      >
        <span aria-hidden="true" className="absolute right-5 top-3 font-serif text-5xl font-semibold text-navy/10">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`block h-1 rounded-full bg-gold transition-all duration-700 ${go ? 'w-10' : 'w-0'}`} />
        <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
        <Typewriter
          className="mt-3 block leading-relaxed text-navy/80"
          text={item.description}
          active={go}
          onDone={() => {
            setFinished(true);
            onDone();
          }}
        />
      </div>
    </li>
  );
}

export function CoreValues() {
  const [done, setDone] = useState(0);

  return (
    <section className="bg-mist py-16 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading heading={values.heading} />
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {values.items.map((item, i) => (
            <ValueCard
              key={item.title}
              item={item}
              index={i}
              open={done >= i}
              onDone={() => setDone((d) => Math.max(d, i + 1))}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}

// Each card has its own accent. It opens as a dot of that colour, grows to fill the card, and the colour
// settles into the border while the text fades in.
const SERVE_COLORS = ['#e0a526', '#14a38b', '#e4572e', '#7c5cd6', '#2f7de1', '#d6457a'];
const DOT = 'circle(0.4rem at 50% 50%)';
const OPENED = 'circle(150% at 50% 50%)';

interface ServeCardProps {
  item: { label: string; summary: string };
  index: number;
  color: string;
  open: boolean;
  advance: Dispatch<SetStateAction<number>>;
}

function ServeCard({ item, index, color, open, advance }: ServeCardProps) {
  const [ref, seen] = useInView<HTMLLIElement>();
  const go = reducedMotion() || (seen && open);

  // Hand over to the next card shortly after this one starts opening, so they play one after another.
  useEffect(() => {
    if (!go) return;
    const timer = setTimeout(() => advance((d) => Math.max(d, index + 1)), 450);
    return () => clearTimeout(timer);
  }, [go, index, advance]);

  return (
    <li ref={ref} className="flex transition-transform duration-300 motion-safe:hover:-translate-y-1">
      <div
        className="w-full rounded-2xl border-2 p-6 transition-[clip-path,background-color,box-shadow] duration-700 ease-out hover:shadow-lg motion-reduce:transition-none"
        style={{
          borderColor: color,
          backgroundColor: go ? '#fff' : color,
          clipPath: go ? OPENED : DOT,
          transitionDelay: '0ms, 250ms, 0ms',
        }}
      >
        <div className={`transition-opacity duration-500 motion-reduce:transition-none ${go ? 'opacity-100 delay-300' : 'opacity-0'}`}>
          <h3 className="flex items-center gap-3 text-lg font-semibold">
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
            {item.label}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-navy/80">{item.summary}</p>
        </div>
      </div>
    </li>
  );
}

export function WhoWeServe() {
  const [done, setDone] = useState(0);

  return (
    <section id="who-we-serve" className="py-16 md:py-20">
      <Container>
        <Reveal>
          <SectionHeading heading={whoWeServe.heading} intro={whoWeServe.intro} />
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whoWeServe.items.map((item, i) => (
            <ServeCard
              key={item.label}
              item={item}
              index={i}
              color={SERVE_COLORS[i % SERVE_COLORS.length]}
              open={done >= i}
              advance={setDone}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}