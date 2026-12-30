// All copy lives here so the page can be re-themed without touching layout.
// Sections read from this file; remove a section by deleting it from App.tsx.
//
// This is a SAMPLE brand page for the Nixor Student Government (NSG). Names,
// numbers and events are placeholders, not real data from Nixor College.

export const brand = {
  name: 'Nixor Student Government',
  short: 'NSG',
  tagline: 'One campus. One voice. One standard.',
}

export const nav = {
  links: [
    { label: 'Identity', href: '#identity' },
    { label: 'Wings', href: '#wings' },
    { label: 'Council', href: '#team' },
    { label: 'Rentals', href: '#rentals' },
  ],
  session: '2026 / 27',
}

export const hero = {
  badge: 'Nixor College · Karachi',
  name: 'Nixor Student Government',
  mark: 'NSG',
  title: 'One campus. One voice. One standard.',
  highlight: 'One standard.',
  description:
    'NSG is the student body of Nixor College. A mark for the students who set the tone, keep their word and carry the campus with them.',
  // Photo 1 sits behind the hero as a translucent backdrop.
  backdrop: '/team/cabinet-1.jpg',
  backdropAlt: 'The NSG cabinet on campus at Nixor College',
  footnote: 'Sample brand page. Not an official Nixor College website.',
  links: [
    { label: 'The identity', href: '#identity' },
    { label: 'The council', href: '#team' },
  ],
  session: 'Session 2026 — 2027',
}

export const wings = {
  label: 'One body. Every wing.',
  items: ['Academics', 'Sports', 'Culture', 'Debate', 'Community Service', 'Media', 'Arts', 'Entrepreneurship'],
}

export const identity = {
  eyebrow: 'The identity',
  title: 'A name, a mark, and a line we hold.',
  description:
    'NSG is the student government of Nixor College. It is a standard before it is a council. The mark stands for the students who show up, say the plain thing, and finish what they start.',
  pillars: [
    {
      index: '01',
      title: 'Voice',
      description: 'We speak plainly, in public, and on time. No noise, and no flattery.',
    },
    {
      index: '02',
      title: 'Presence',
      description: 'We are in the corridor, on the field and in the hall. The mark is seen where students are.',
    },
    {
      index: '03',
      title: 'Standard',
      description: 'What we start, we finish. What we promise, we show. Every term, in the open.',
    },
  ],
}

export const team = {
  eyebrow: 'The council',
  title: 'The people behind the mark.',
  description: 'The cabinet that carries NSG this session. One body, one standard.',
  captionNote: 'Session 2026 to 2027',
  // Both group photos sit at these paths in the public/team/ folder.
  // Photo 1 (landscape) also shows as the translucent hero backdrop.
  photos: [
    {
      src: '/team/cabinet-1.jpg',
      alt: 'Student government cabinet group photo under the wooden roof at Nixor College',
      caption: 'The cabinet, on campus',
    },
    {
      src: '/team/cabinet-2.jpg',
      alt: 'Council members on the outdoor stairs at Nixor College',
      caption: 'Council members on the steps',
      tall: true,
    },
  ],
  roles: ['President', 'Vice President', 'General Secretary', 'Treasurer', 'Director of Events', 'Director of Welfare'],
}

export const rentals = {
  eyebrow: 'NSG Rentals',
  title: 'Rent a space at NSG.',
  description: 'NSG Rentals opens campus spaces for events and activities. Pick your campus and send a request.',
  campuses: [
    {
      name: 'Clifton campus',
      title: 'Clifton campus',
      description: 'Book a space at the Clifton campus for your event, drive or meeting.',
      link: {
        label: 'Rent a space at the Clifton campus',
        href: 'https://forms.gle/dqEYmsPTnuEjedP87',
      },
      pending: '',
    },
    {
      name: 'Bahadurabad campus',
      title: 'Bahadurabad campus',
      description: 'Book a space at the Bahadurabad campus for your event, drive or meeting.',
      link: null,
      pending: 'Rental link coming soon.',
    },
  ],
}

export const footer = {
  blurb: 'A sample brand page for the Nixor Student Government. Not an official Nixor College website.',
  links: [
    { label: 'The identity', href: '#identity' },
    { label: 'The wings', href: '#wings' },
    { label: 'The council', href: '#team' },
    { label: 'NSG Rentals', href: '#rentals' },
  ],
  legal: `© ${new Date().getFullYear()} Nixor Student Government · Sample page`,
}
