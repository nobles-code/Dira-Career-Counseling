// src/pages/Contact.tsx
import ContactChannels from '../components/sections/ContactChannels';
import ContactTopics from '../components/sections/ContactTopics';
import CompassMark from '../components/ui/CompassMark';
import Container from '../components/ui/Container';
import { contact } from '../content/site';
import { getChannelLinks } from '../lib/contact';
import { useOpenStatus } from '../lib/hours';
import { usePageMeta } from '../lib/usePageMeta';

// Same slow top-to-bottom fade as the Services hero: each line starts 600ms after the one above.
const fade = (line: number) => ({ animationDelay: `${line * 600}ms` });

export default function Contact() {
  usePageMeta('Contact', 'Get in touch with Dira Careers & Counselling on WhatsApp, email or phone.');
  const open = useOpenStatus();

  const whatsapp = contact.whatsapp;
  const others = getChannelLinks(contact).filter((channel) => channel.kind !== 'whatsapp');
  const hasOthers = others.length > 0 || Boolean(contact.location);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-linear-to-br from-navy via-navy to-teal-dark/70 py-20 text-white md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 -z-10 -translate-y-1/2 text-white/10 md:right-10"
        >
          <CompassMark className="h-[26rem] w-[26rem] motion-safe:animate-swing" />
        </div>
        <Container>
          <h1 className="text-4xl font-semibold motion-safe:animate-fade-slow md:text-5xl" style={fade(0)}>
            Get in Touch
          </h1>
          <p
            className="mt-6 max-w-3xl text-lg leading-relaxed text-white/85 motion-safe:animate-fade-slow"
            style={fade(1)}
          >
            Tell us a little about what you need and we will point you in the right direction. Whether
            you are a learner, a parent, a school or a partner, we would like to hear from you.
          </p>
          {open && (
            <div
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium motion-safe:animate-fade-slow"
              style={fade(2)}
            >
              <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
                {open.status.open && (
                  <span className="absolute inset-0 rounded-full bg-teal motion-safe:animate-ping" />
                )}
                <span className={`relative h-2.5 w-2.5 rounded-full ${open.status.open ? 'bg-teal' : 'bg-gold'}`} />
              </span>
              {open.status.text}
            </div>
          )}
        </Container>
      </section>

      {whatsapp && <ContactTopics whatsapp={whatsapp} />}

      <ContactChannels
        others={others}
        location={contact.location}
        heading={whatsapp ? 'Other ways to reach us' : 'Reach us'}
      />

      {!whatsapp && !hasOthers && (
        <Container as="section" className="pb-20">
          <p className="text-lg text-navy/80">Our contact details are being set up. Please check back soon.</p>
        </Container>
      )}
    </>
  );
}