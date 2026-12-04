// src/content/imagery.ts
import type { ImageFeatureContent, ServiceId } from '../types/content';
 import workshopGrowth from '../assets/workshop-growth.png';
 import workshopGuidance from '../assets/workshop-guidance.png';
 import workshopPartners from '../assets/workshop-partners.png';
// Services hero slides (placeholders from existing assets; swap the path when you have the right photo)
import servicesCareerBg from '../assets/howitworks-1.jpg';
import servicesCounsellingBg from '../assets/counselling-first-session.webp';
import servicesParentsBg from '../assets/audience-2.jpg';
import servicesMentorshipBg from '../assets/audience-3.jpg';
import servicesOutreachBg from '../assets/hero-session-1-outdoor.jpg';
//About page hero background: landscape photo of the founder, face in the right half
import aboutHero from '../assets/about-hero-1.png';
// About, "Why Dira exists": cartoon character gesturing the question "why?" (transparent PNG, roughly square)
import whyDiraCartoon from '../assets/why-dira-cartoon.jpg';
// About, "Building Partnerships": cartoon of people joining hands or shaking hands (transparent PNG, roughly square)
import partnershipsCartoon from '../assets/partnerships-cartoon.png';
// About hero background on phones (under 768px): portrait or squarer crop, face centred
import aboutHeroMobile from '../assets/about-hero-mobile-1.png';
// Approach hero background (placeholder from existing assets): landscape, subject on the right because the text sits on the left
import approachHero from '../assets/howitworks-2.jpg';

// `position` is the CSS object-position, the same idea as the Services hero.
export const approachHeroImage = { src: approachHero, position: '70% 30%' };


// Services hero: one background per slide, keyed by the slide's service id ('intro' is the first slide).
// `position` is the CSS object-position; keep the subject on the right, away from the text on the left.
export const servicesHeroImages: Record<'intro' | ServiceId, { src: string; position: string }> = {
  intro: { src: workshopPartners, position: '70% 30%' },
  'career-guidance': { src: servicesCareerBg, position: '70% 30%' },
  counselling: { src: servicesCounsellingBg, position: '70% 30%' },
  'parent-education': { src: servicesParentsBg, position: '70% 30%' },
  'school-programmes': { src: workshopGuidance, position: '70% 30%' },
  'personal-development': { src: servicesMentorshipBg, position: '70% 30%' },
  'community-outreach': { src: servicesOutreachBg, position: '70% 30%' },
};

export { aboutHero, aboutHeroMobile, whyDiraCartoon, partnershipsCartoon };

export const featureImages: Record<'services' | 'approach' | 'partner', ImageFeatureContent> = {
  services: {
    image: workshopGrowth,
    alt: 'A facilitator speaking to a small group beside a flipchart listing self-awareness, better choices, healthy relationships and personal growth.',
    width: 1672,
    height: 941,
    eyebrow: 'Personal development',
    heading: 'Guidance that begins with knowing yourself',
    body: [
      'Good decisions about education and careers start with self-awareness. Our sessions help learners and young people understand their strengths, interests and values, so the choices they make are truly their own.',
      'From there we build towards healthier relationships, steady personal growth and a clearer picture of what comes next.',
    ],
    points: ['Self-awareness', 'Better choices', 'Healthy relationships', 'Personal growth'],
  },
  approach: {
    image: workshopGuidance,
    alt: 'A presenter addressing seated participants in a bright room, with a screen titled Building a Positive Future.',
    width: 1536,
    height: 1024,
    eyebrow: 'How we work',
    heading: 'Listen. Support. Empower.',
    body: [
      'We start by listening. Every learner, parent and school begins from a different place, so we take time to understand where someone is before suggesting where they could go.',
      'Then we help people set goals, work through the challenges in the way, and keep growing with support around them.',
    ],
    points: ['Know yourself', 'Set goals', 'Overcome challenges', 'Grow with support'],
    reverse: true,
  },
  partner: {
    image: workshopPartners,
    alt: 'A facilitator addressing a seated group at a guidance workshop, with a Counselling & Guidance banner behind her.',
    width: 1536,
    height: 1024,
    eyebrow: 'Partnerships',
    heading: 'Together for a brighter future',
    body: [
      'We work with schools, parent groups, community organisations and development partners to bring career guidance and personal development to the people who need it most.',
      'If you would like to host a session, run a programme for your learners or explore a partnership, we would be glad to talk.',
    ],
    points: ['Listen', 'Support', 'Empower', 'Grow'],
    tone: 'mist',
  },
};