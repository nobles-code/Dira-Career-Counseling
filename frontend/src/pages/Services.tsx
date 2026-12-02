// src/pages/Services.tsx
import ButtonLink from '../components/ui/ButtonLink';
import Container from '../components/ui/Container';
import { servicesClosing, servicesIntro } from '../content/services';
import { usePageMeta } from '../lib/usePageMeta';
import ImageFeature from '../components/sections/ImageFeature';
import ServiceIndex from '../components/sections/ServiceIndex';
import ServicesHero from '../components/sections/ServicesHero';
import ServiceTrail from '../components/sections/ServiceTrail';
import { featureImages } from '../content/imagery';
import Reveal from '../components/ui/Reveal';

export default function Services() {
  usePageMeta('Services', servicesIntro.body);

  return (
    <>
      <ServicesHero />
      <ServiceIndex />
      <ServiceTrail />
      <ImageFeature {...featureImages.services} />

      <Container as="section" className="py-16 text-center">
        <Reveal>
          <p className="mx-auto max-w-3xl font-serif text-xl leading-relaxed">{servicesClosing}</p>
          <ButtonLink to="/contact" className="mt-8">
            Get in Touch
          </ButtonLink>
        </Reveal>
      </Container>
    </>
  );
}