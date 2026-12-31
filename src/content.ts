// All copy lives here so the page can be re-themed without touching layout.
//
// This is a brand page for the Nixor Student Government (NSG). Event text
// lives in src/events.ts. Names, numbers and events that are in [brackets]
// are placeholders, not real data from Nixor College.

export const brand = {
  name: 'Nixor Student Government',
  short: 'NSG',
  tagline: 'One campus. One voice. One standard.',
}

export const instagram = {
  label: 'Instagram',
  // Replace with the final NSG Instagram link if it changes.
  href: 'https://www.instagram.com/nixorgov/',
}

export const nav = {
  links: [
    { label: 'Home', href: '/#top' },
    { label: 'Identity', href: '/#identity' },
    { label: 'Wings', href: '/#wings' },
    { label: 'Events', href: '/events' },
    { label: 'NSG Rentals', href: '/#rentals' },
  ],
  cta: { label: 'Rent a Space', href: '/#rentals' },
  session: '2026 / 27',
}

export const hero = {
  tagline: 'Here to Serve!',
  title: 'Nixor Student Government',
  description: 'The student body of Nixor College. One campus. One voice. One standard.',
  // Team photo. It shows at full width and natural aspect ratio, below the navbar.
  backdrop: '/team/cabinet-1.jpg',
  backdropAlt: 'The NSG cabinet on campus at Nixor College',
  footnote: 'Sample brand page. Not an official Nixor College website.',
  links: [
    { label: 'Rent a Space', href: '#rentals', primary: true },
    { label: 'See Events', href: '/events', primary: false },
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

export type RentalButton = {
  label: string
  // Set to null to show the button as disabled with "Coming soon".
  href: string | null
}

export const rentals = {
  eyebrow: 'NSG Rentals',
  title: 'Rent a space at NSG.',
  description: 'NSG Rentals opens campus spaces, rooms and equipment for events and activities. Pick your campus and send a request.',
  campuses: [
    {
      name: 'Clifton campus',
      title: 'Clifton campus',
      description: 'Book a space and equipment at the Clifton campus for your event, drive or meeting.',
      buttons: [
        {
          label: 'Book Space & Equipment',
          href: 'https://forms.gle/dqEYmsPTnuEjedP87',
        },
      ] satisfies RentalButton[],
    },
    {
      name: 'Bahadurabad campus',
      title: 'Bahadurabad campus',
      description: 'Book a room or equipment at the Bahadurabad campus for your event, drive or meeting.',
      buttons: [
        {
          label: 'Book a Room',
          href: 'https://docs.google.com/forms/u/1/d/e/1FAIpQLSf-HKnph3tSbzbHcq0HyS6Fs0PaonZmGYD8sex-AUQcTBZ48g/viewform?usp=sharing&ouid=115582146743528982067',
        },
        {
          label: 'Book Equipment',
          href: 'https://docs.google.com/forms/u/1/d/e/1FAIpQLScUm4Nx3sClS_yQym83GX9PiZ8MgbjP8pTh_lK2nOQZuvCf0Q/viewform?usp=sharing&ouid=115582146743528982067',
        },
      ] satisfies RentalButton[],
    },
  ],
}

export const footer = {
  blurb: 'A brand page for the Nixor Student Government. Not an official Nixor College website.',
  links: [
    { label: 'The identity', href: '/#identity' },
    { label: 'The wings', href: '/#wings' },
    { label: 'Events', href: '/events' },
    { label: 'NSG Rentals', href: '/#rentals' },
  ],
  legal: `© ${new Date().getFullYear()} Nixor Student Government`,
}
