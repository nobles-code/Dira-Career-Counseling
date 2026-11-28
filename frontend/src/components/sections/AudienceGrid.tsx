// src/components/sections/AudienceGrid.tsx
import { Link } from 'react-router-dom';
import { audiences, audiencesSection } from '../../content/home';
import { audienceImages } from '../../content/audienceImages';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';

export default function AudienceGrid() {
  return (
    <section id="audiences" className="relative overflow-hidden py-20 md:py-28">
      {/* Soft glow behind the heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/5 blur-3xl"
      />
      <Container className="relative">
        <Reveal>
          <SectionHeading heading={audiencesSection.heading} intro={audiencesSection.intro} />
        </Reveal>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, index) => {
            const image = audienceImages[index];
            const number = String(index + 1).padStart(2, '0');
            return (
              <li key={audience.id}>
                <Reveal delay={index * 100} className="h-full">
                  <Link
                    to={audience.to}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition duration-300 hover:border-teal hover:shadow-xl hover:shadow-navy/10 motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy lg:aspect-[4/3]">
                      {image ? (
                        <img
                          src={image}
                          alt=""
                          width={1200}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                        />
                      ) : (
                       // Fallback if a card has no photo in audienceImages.ts
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 grid place-items-center bg-linear-to-br from-navy via-navy-dark to-teal-dark bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] bg-[length:16px_16px] font-serif text-7xl font-semibold text-white/15"
                        >
                          {number}
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-navy/55 via-transparent to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-widest text-navy backdrop-blur"
                      >
                        {number}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="h-1 w-10 rounded-full bg-gold transition-all duration-300 group-hover:w-16" />
                      <h3 className="mt-5 text-xl font-semibold">{audience.label}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/80">{audience.summary}</p>
                      <span className="mt-6 text-sm font-semibold text-teal-dark group-hover:underline">
                        {audience.ctaLabel}{' '}
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}