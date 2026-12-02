// src/content/partner.ts
export const partner = {
  eyebrow: 'Partner With Dira',
  heading: 'Building Partnerships for Greater Impact',
  intro:
    'Dira welcomes partnerships with organisations and individuals who share our commitment to education, career development, mentorship, inclusion and human development.',
  partnerTypes: [
    'Families',
    'Schools',
    'Employers',
    'Mentors',
    'Community organisations',
    'Development partners',
  ],
  body: 'Meaningful career and personal development requires collective effort. Families, schools, employers, mentors, community organisations and development partners all have a role to play in creating environments where individuals can discover their strengths, explore opportunities and make informed decisions. Together, we can help expand access to information, strengthen support systems and create more opportunities for individuals and communities to thrive.',
  closingLine:
    'Let’s help more people move from uncertainty to clarity, from possibility to purposeful action.',
};

// Single place that builds the WhatsApp message, so the hero, the circle and the pledge stay in step.
export const partnerEnquiry = (partnerType?: string) =>
  partnerType
    ? `Hello Dira, I would like to explore a partnership.\nPartner type: ${partnerType}\nOrganisation:`
    : 'Hello Dira, I would like to explore a partnership.';

// Phrases of partner.body that get the highlighter underline. Each must appear in the body word for word.
export const partnerOutcomes = [
  'expand access to information',
  'strengthen support systems',
  'create more opportunities',
];

// One line per partner type, shown beside the circle. New copy drawn from the services text: edit freely.
export const partnerRoles: Record<string, string> = {
  Families: 'Informed conversations at home, so young people feel supported rather than pressured.',
  Schools: 'Room for career discovery sessions, learner workshops and structured programmes.',
  Employers: 'Insight into the changing world of work and the skills it asks for.',
  Mentors: 'Positive role models who share experience and encouragement.',
  'Community organisations': 'Trusted links to the learners and families who are hardest to reach.',
  'Development partners': 'Support that widens access to information and opportunities for growth.',
};