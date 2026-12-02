// src/pages/Partner.tsx
import ImageFeature from '../components/sections/ImageFeature';
import PartnerCircle from '../components/sections/PartnerCircle';
import PartnerPledge, { PartnerClosing } from '../components/sections/PartnerPledge';
import ButtonLink from '../components/ui/ButtonLink';
import CompassMark from '../components/ui/CompassMark';
import Container from '../components/ui/Container';
import { featureImages } from '../content/imagery';
import { partner, partnerEnquiry } from '../content/partner';
import { contact } from '../content/site';
import { whatsappUrl } from '../lib/contact';
import { usePageMeta } from '../lib/usePageMeta';

// Same slow top-to-bottom fade as the Services and Contact heroes: each line starts 600ms after the one above.
const fade = (line: number) => ({ animationDelay: `${line * 600}ms` });

// Six dots on the hero's orbit ring (viewBox 0-100, radius 44).
const ORBIT = Array.from({ length: 6 }, (_, i) => {
  const angle = (i * 60 * Math.PI) / 180;
  return { x: 50 + 44 * Math.cos(angle), y: 50 + 44 * Math.sin(angle) };
});

export default function Partner() {
  usePageMeta(
    'Partner With Us',
    'Partner with Dira Careers & Counselling to widen access to career guidance, mentorship and opportunity.',
  );

  const chat = contact.whatsapp ? whatsappUrl(contact.whatsapp, partnerEnquiry()) : null;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-linear-to-br from-navy via-navy to-teal-dark/70 py-20 text-white md:py-28">
        {/* Six partners orbiting a compass: the idea of the page before a word is read */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-1/2 -z-10 h-[30rem] w-[30rem] -translate-y-1/2 md:right-6"
        >
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full text-white/25 motion-safe:animate-spin [animation-duration:80s]"
          >
            <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="0.6 2" strokeLinecap="round" />
            <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="0.6 2.4" strokeLinecap="round" />
            {ORBIT.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="1.8" className={i % 2 ? 'fill-teal' : 'fill-gold'} />
            ))}
          </svg>
          <CompassMark className="absolute inset-[32%] text-white/10 motion-safe:animate-swing" />
        </div>

        <Container>
          <p
            className="text-sm font-semibold uppercase tracking-widest text-gold motion-safe:animate-fade-slow"
            style={fade(0)}
          >
            {partner.eyebrow}
          </p>
          <h1
            className="mt-5 max-w-3xl text-4xl font-semibold leading-tight motion-safe:animate-fade-slow sm:text-5xl"
            style={fade(1)}
          >
            {partner.heading}
          </h1>
          <p
            className="mt-6 max-w-3xl text-lg leading-relaxed text-white/85 motion-safe:animate-fade-slow"
            style={fade(2)}
          >
            {partner.intro}
          </p>
          <div className="mt-8 motion-safe:animate-fade-slow" style={fade(3)}>
            <ButtonLink to={chat ?? '/contact'}>Start a partnership conversation</ButtonLink>
          </div>
        </Container>
      </section>

      <ImageFeature {...featureImages.partner} />
      <PartnerCircle />
      <PartnerPledge chat={chat} />
      <PartnerClosing />
    </>
  );
}