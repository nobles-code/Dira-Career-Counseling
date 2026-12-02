// src/components/ui/ServiceGlyph.tsx
import type { ServiceId } from '../../types/content';

// Each glyph is a few open strokes; they draw themselves one after another when `drawn` turns true.
export const GLYPHS: Record<ServiceId, string[]> = {
  // Signpost
  'career-guidance': ['M32 58V8', 'M32 14H48L55 21L48 28H32', 'M32 34H16L9 41L16 48H32'],
  // Speech bubble holding a heart
  counselling: [
    'M18 18h28a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H32l-8 7v-7h-6a6 6 0 0 1-6-6V24a6 6 0 0 1 6-6z',
    'M32 36C24 30 24 23 28.5 23C30.5 23 32 24.5 32 26C32 24.5 33.5 23 35.5 23C40 23 40 30 32 36z',
  ],
  // Adult and child side by side
  'parent-education': [
    'M24 10a6 6 0 1 0 0 12a6 6 0 1 0 0-12z',
    'M12 56V38a12 12 0 0 1 24 0v18',
    'M46 28a5 5 0 1 0 0 10a5 5 0 1 0 0-10z',
    'M38 56V48a8 8 0 0 1 16 0v8',
  ],
  // Open book
  'school-programmes': [
    'M32 18C26 13 16 13 8 15V49C16 47 26 47 32 52C38 47 48 47 56 49V15C48 13 38 13 32 18Z',
    'M32 18V52',
  ],
  // Rising steps with a flag at the top
  'personal-development': ['M6 56H18V44H30V32H42V20H54', 'M54 20V6', 'M54 6L44 10L54 14'],
  // Ripples spreading outwards
  'community-outreach': [
    'M32 27a5 5 0 1 0 0 10a5 5 0 1 0 0-10z',
    'M32 17a15 15 0 1 0 0 30a15 15 0 1 0 0-30z',
    'M32 6a26 26 0 1 0 0 52a26 26 0 1 0 0-52z',
  ],
};

interface GlyphStrokesProps {
  paths: string[];
  drawn: boolean;
  className?: string;
}

// Draws any set of 64x64 strokes line by line when `drawn` turns true.
export function GlyphStrokes({ paths, drawn, className }: GlyphStrokesProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          // dash 1 / gap 2 on a path of length 1: offset 1 hides it fully, 0 shows it fully
          className="[stroke-dasharray:1_2] transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
          style={{ strokeDashoffset: drawn ? 0 : 1, transitionDelay: `${i * 220}ms` }}
        />
      ))}
    </svg>
  );
}

interface ServiceGlyphProps {
  id: ServiceId;
  drawn: boolean;
  className?: string;
}

export default function ServiceGlyph({ id, drawn, className }: ServiceGlyphProps) {
  return <GlyphStrokes paths={GLYPHS[id]} drawn={drawn} className={className} />;
}