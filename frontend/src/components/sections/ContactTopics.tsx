// src/components/sections/ContactTopics.tsx
import { useEffect, useState } from 'react';
import { services } from '../../content/services';
import { whatsappUrl } from '../../lib/contact';
import type { ServiceId } from '../../types/content';
import ButtonLink from '../ui/ButtonLink';
import CompassMark from '../ui/CompassMark';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import ServiceGlyph from '../ui/ServiceGlyph';
import { reducedMotion } from '../ui/Typewriter';

const topics: { id: ServiceId | 'general'; title: string; enquiry: string }[] = [
  ...services.map(({ id, title, enquiry }) => ({ id, title, enquiry })),
  {
    id: 'general',
    title: 'Something else',
    enquiry: 'Hello Dira, I would like to find out more about your services.',
  },
];

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';

export default function ContactTopics({ whatsapp }: { whatsapp: string }) {
  const [selected, setSelected] = useState(topics[0]);
  // `shown` trails `selected` by a moment, which is what makes the "typing" dots appear between topics.
  const [shown, setShown] = useState(topics[0].id);
  const typing = shown !== selected.id;

  useEffect(() => {
    if (reducedMotion()) {
      setShown(selected.id);
      return;
    }
    const t = setTimeout(() => setShown(selected.id), 650);
    return () => clearTimeout(t);
  }, [selected.id]);

  return (
    <section className="bg-mist">
      <Container className="py-14 md:py-20">
        <Reveal>
          <h2 className="text-2xl font-semibold">Start a conversation on WhatsApp</h2>
          <p className="mt-3 max-w-2xl text-navy/80">
            Choose a topic and WhatsApp opens with a message ready to send. Please keep your first
            message brief and avoid sharing sensitive personal details.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_22rem] lg:gap-14">
          {/* A swipeable row on phones, a vertical list on desktop: same buttons, different layout */}
          <div
            role="group"
            aria-label="Choose a topic"
            className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {topics.map((topic) => {
              const on = topic.id === selected.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(topic)}
                  className={`flex w-60 shrink-0 items-center gap-3 rounded-2xl border px-3 py-2.5 text-left font-semibold transition motion-safe:hover:-translate-y-0.5 lg:w-auto lg:px-4 lg:py-3 ${FOCUS} ${
                    on ? 'border-teal bg-white shadow-md ring-2 ring-teal/25' : 'border-navy/10 bg-white/60 hover:bg-white'
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors lg:h-11 lg:w-11 ${
                      on ? 'bg-teal text-white' : 'bg-navy/5 text-navy'
                    }`}
                  >
                    {topic.id === 'general' ? (
                      <CompassMark className="h-6 w-6" />
                    ) : (
                      <ServiceGlyph id={topic.id} drawn className="h-6 w-6 lg:h-7 lg:w-7" />
                    )}
                  </span>
                  <span>{topic.title}</span>
                </button>
              );
            })}
          </div>

          <div className="mx-auto w-full max-w-[22rem] lg:sticky lg:top-28">
            <div className="rounded-[2.25rem] bg-navy p-2.5 shadow-2xl">
              <div className="overflow-hidden rounded-[1.75rem] bg-mist">
                <div className="flex items-center gap-3 bg-teal-dark px-4 py-3 text-white">
                  <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
                    <CompassMark className="h-6 w-6" />
                  </span>
                  <span className="font-semibold">Dira Careers &amp; Counselling</span>
                </div>

                <div aria-live="polite" className="flex min-h-[15rem] flex-col justify-end p-4">
                  {typing ? (
                    <div aria-hidden="true" className="ml-auto flex gap-1.5 rounded-2xl rounded-br-sm bg-white px-4 py-3 shadow">
                      {[0, 150, 300].map((delay) => (
                        <span
                          key={delay}
                          className="h-2 w-2 rounded-full bg-navy/40 motion-safe:animate-bounce"
                          style={{ animationDelay: `${delay}ms` }}
                        />
                      ))}
                    </div>
                  ) : (
                    <p
                      key={selected.id}
                      className="ml-auto max-w-[88%] whitespace-pre-line rounded-2xl rounded-br-sm bg-white px-4 py-3 text-sm leading-relaxed shadow motion-safe:animate-fade-up"
                    >
                      {selected.enquiry}
                    </p>
                  )}
                </div>

                <div aria-hidden="true" className="flex items-center gap-2 border-t border-navy/10 bg-white px-3 py-2.5">
                  <span className="h-9 flex-1 rounded-full bg-mist" />
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-teal text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M3 20l18-8L3 4v6l11 2-11 2z" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <ButtonLink to={whatsappUrl(whatsapp, selected.enquiry)}>Chat on WhatsApp</ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}