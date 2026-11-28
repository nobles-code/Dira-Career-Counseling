// src/content/heroSlides.ts
import heroMain from '../assets/hero-16000.png';
import heroMainSmall from '../assets/hero-800.png';

// ── Add your session photos here ─────────────────────────────
// One import per photo. Files live in src/assets/.
import sessionOutdoor from '../assets/hero-session-1-outdoor.jpg'; // SLIDE 2: session in an open ground
import sessionHotel from '../assets/hero-session-2-hotel.jpg'; // SLIDE 3: session in a hotel
import sessionVenue from '../assets/hero-session-3-venue.png'; // SLIDE 4: session in another place

export interface HeroSlide {
  src: string;
  srcSet?: string;
}

// Slides play in this order. To add one: add an import above, then one line here.
export const heroSlides: HeroSlide[] = [
  { src: heroMain, srcSet: `${heroMainSmall} 800w, ${heroMain} 1600w` }, // SLIDE 1: current hero
  { src: sessionOutdoor },
  { src: sessionHotel },
  { src: sessionVenue },
];