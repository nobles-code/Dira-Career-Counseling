// src/content/approachQuotes.ts

export interface ApproachQuote {
  text: string;
  /** Who said it. Leave out to show the site name. For real testimonials, use the person's name (with their consent). */
  author?: string;
}

// One quote per principle card, in the same order as `principles` in approach.ts.
export const approachQuotes: ApproachQuote[] = [
  // Card 1
  {
    text: 'Our sessions help learners and young people understand their strengths, interests and values, so the choices they make are truly their own.',
  },
  // Card 2
  {
    text: 'From there we build towards healthier relationships, steady personal growth and a clearer picture of what comes next.',
  },
  // Card 3
  {
    text: 'Every learner, parent and school begins from a different place, so we take time to understand where someone is before suggesting where they could go.',
  },
  // Card 4
  {
    text: 'We work with schools, parent groups, community organisations and development partners to bring career guidance and personal development to the people who need it most.',
  },
];