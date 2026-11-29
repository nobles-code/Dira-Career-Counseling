// src/pages/About.tsx
import { Link } from 'react-router-dom';
import CtaBand from '../components/sections/CtaBand';
import CompassMark from '../components/ui/CompassMark';
import Container from '../components/ui/Container';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import AboutIntro from '../components/sections/AboutIntro';
import { CoreValues, VisionMission, WhoWeServe } from '../components/sections/AboutPurpose';
import {
  founder,
  inclusion,
  partnerships,
  team,
  whyDira,
} from '../content/about';
import { usePageMeta } from '../lib/usePageMeta';
import { partnershipsCartoon, whyDiraCartoon } from '../content/imagery';

const bodyText = 'text-lg leading-relaxed text-navy/85';

const Dot = () => (
  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
);

export default function About() {
  usePageMeta('About');
  const [founderRole, ...founderFocus] = founder.title.split(' | ');

  return (
    <>
      <AboutIntro />
      <VisionMission />
      <CoreValues />

      {/* Why Dira exists */}
      <section className="bg-mist py-16 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-5">
          <div className="lg:sticky lg:top-28 lg:col-span-2 lg:self-start">
            <Reveal>
              <SectionHeading heading={whyDira.heading} />
            </Reveal>
            <Reveal delay={150}>
              <div className="relative mx-auto mt-8 w-full max-w-md lg:max-w-none">
                <span aria-hidden="true" className="absolute inset-3 rounded-full bg-gold/20" />
                <img src={whyDiraCartoon} alt="" loading="lazy" className="relative h-auto w-full" />
              </div>
            </Reveal>
          </div>
          <div className={`space-y-5 lg:col-span-3 ${bodyText}`}>
            {whyDira.body.map((paragraph) => (
              <Reveal key={paragraph}>
                <p
                  className={
                    paragraph === 'Dira exists to help bridge these gaps.'
                      ? 'font-serif text-2xl text-teal-dark'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl bg-navy p-8 text-white">
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-10">
                  <CompassMark className="h-44 w-44 text-white/10 motion-safe:animate-swing" />
                </span>
                <p className="relative text-sm font-semibold uppercase tracking-widest text-gold">
                  {whyDira.convictionLead}
                </p>
                <p className="relative mt-3 font-serif text-2xl leading-snug">{whyDira.conviction}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

    <WhoWeServe />

      {/* Inclusion */}
      <section id="inclusion" className="bg-mist py-16 md:py-20">
        <Container>
          <Reveal>
            <SectionHeading heading={inclusion.heading} />
            <p className="mt-8 max-w-3xl font-serif text-2xl leading-snug text-teal-dark">
              {inclusion.body[0]}
            </p>
          </Reveal>
          <div className={`mt-8 grid gap-6 md:grid-cols-2 ${bodyText}`}>
            {inclusion.body.slice(1).map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 120}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold">{inclusion.commitmentsHeading}</h3>
              <ul className="mt-4 space-y-3 text-navy/85">
                {inclusion.commitments.map((commitment) => (
                  <li key={commitment} className="flex items-start gap-3">
                    <Dot />
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal>
            <p className={`mt-8 max-w-3xl ${bodyText}`}>{inclusion.closing}</p>
          </Reveal>
        </Container>
      </section>

      {/* Founder */}
      <section className="py-16 md:py-20">
<Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal>
              <div className="relative">
                <span aria-hidden="true" className="absolute -bottom-2 -right-2 h-full w-full rounded-3xl border-2 border-gold" />
                <figure className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-navy shadow-xl sm:aspect-[4/5]">
                  {founder.photo ? (
                    <img
                      src={founder.photo}
                      alt={`${founder.name}, ${founderRole}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center font-serif text-9xl text-gold">
                      {founder.name[0]}
                    </div>
                  )}
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/95 via-navy/70 to-transparent p-6 pt-28 text-white sm:p-8 sm:pt-32">
                    <p className="text-sm font-semibold uppercase tracking-widest text-gold">{founder.eyebrow}</p>
                    <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{founder.name}</h2>
                    <p className="mt-1 font-medium text-white/90">{founderRole}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {founderFocus.map((focus) => (
                        <li key={focus} className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                          {focus}
                        </li>
                      ))}
                    </ul>
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-7">
            <ul className="space-y-1 text-navy/85">
              {founder.credentials.map((credential) => (
                <li key={credential} className="flex items-start gap-2">
                  <Dot />
                  {credential}
                </li>
              ))}
            </ul>
            <div className={`mt-6 space-y-4 ${bodyText}`}>
              {founder.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mt-8 text-sm font-semibold uppercase tracking-widest text-teal-dark">
              {founder.strengthsHeading}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {founder.strengths.map((strength) => (
                <li
                  key={strength}
                  className="rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-medium"
                >
                  {strength}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Partnerships */}
      <section className="bg-mist py-16 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-5">
<div className="lg:sticky lg:top-28 lg:col-span-2 lg:self-start">
            <Reveal>
              <SectionHeading heading={partnerships.heading} />
            </Reveal>
            <Reveal delay={150}>
              <div className="relative mx-auto mt-8 w-full max-w-md lg:max-w-none">
                <span aria-hidden="true" className="absolute inset-3 rounded-full bg-teal/15" />
                <img src={partnershipsCartoon} alt="" loading="lazy" className="relative h-auto w-full" />
              </div>
            </Reveal>
          </div>
          <div className={`space-y-5 lg:col-span-3 ${bodyText}`}>
            {partnerships.body.map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
            <Reveal>
              <Link
                to={partnerships.cta.to}
                className="inline-block rounded-full bg-navy px-6 py-3 text-base font-semibold text-white transition hover:bg-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                {partnerships.cta.label}
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      {team.length > 0 && (
        <section className="py-16 md:py-20">
          <Container>
            <SectionHeading heading="Our Team" />
            <ul className="mt-12 grid gap-8 md:grid-cols-2">
              {team.map((member) => (
                <li key={member.name} className="rounded-2xl border border-navy/10 p-6">
                  {member.photo && (
                    <img src={member.photo} alt={member.name} className="mb-5 h-32 w-32 rounded-2xl object-cover" />
                  )}
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-sm font-medium text-teal-dark">{member.role}</p>
                  <div className="mt-4 space-y-3 text-navy/85">
                    {member.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}