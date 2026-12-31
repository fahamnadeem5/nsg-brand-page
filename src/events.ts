// All event text lives here. Edit this file to add real copy.
// Images sit in one folder per event under /public/events/<slug>/.
// Everything in [brackets] is a labelled placeholder. Replace it.

export type GalleryImage = {
  src: string
  alt: string
  caption: string
}

export type EventItem = {
  slug: string
  name: string
  blurb: string
  summary: string
  writeup: { heading: string; body: string }[]
  gallery: GalleryImage[]
}

function placeholders(slug: string, name: string, count: number): GalleryImage[] {
  return Array.from({ length: count }, (_, i) => ({
    src: `/events/${slug}/placeholder-${i + 1}.svg`,
    alt: `${name} photo placeholder ${i + 1}`,
    caption: `[${name} photo caption ${i + 1} — add text]`,
  }))
}

export const events: EventItem[] = [
  {
    slug: 'fins',
    name: 'FINS',
    blurb: '[FINS one-line summary placeholder — add text]',
    summary: '[FINS intro placeholder — add one or two sentences]',
    writeup: [
      { heading: '[Add heading]', body: '[FINS writeup placeholder — add the FINS writeup here]' },
      { heading: '[Add heading]', body: '[FINS writeup placeholder — add a second paragraph here]' },
    ],
    gallery: placeholders('fins', 'FINS', 6),
  },
  {
    slug: 'nixor-day',
    name: 'Nixor Day',
    blurb: '[Nixor Day one-line summary placeholder — add text]',
    summary: '[Nixor Day intro placeholder — add one or two sentences]',
    writeup: [
      { heading: '[Add heading]', body: '[Nixor Day writeup placeholder — add the Nixor Day writeup here]' },
      { heading: '[Add heading]', body: '[Nixor Day writeup placeholder — add a second paragraph here]' },
    ],
    gallery: placeholders('nixor-day', 'Nixor Day', 6),
  },
  {
    slug: 'raft-regatta',
    name: 'Raft Regatta',
    blurb: '[Raft Regatta one-line summary placeholder — add text]',
    summary: '[Raft Regatta intro placeholder — add one or two sentences]',
    writeup: [
      { heading: '[Add heading]', body: '[Raft Regatta writeup placeholder — add the Raft Regatta writeup here]' },
      { heading: '[Add heading]', body: '[Raft Regatta writeup placeholder — add a second paragraph here]' },
    ],
    gallery: placeholders('raft-regatta', 'Raft Regatta', 6),
  },
  {
    slug: 'beat-the-stigma',
    name: 'Beat the Stigma (BTS)',
    blurb: '[BTS one-line summary placeholder — add text]',
    summary: '[BTS intro placeholder — add one or two sentences]',
    writeup: [
      { heading: '[Add heading]', body: '[BTS writeup placeholder — add the Beat the Stigma writeup here]' },
      { heading: '[Add heading]', body: '[BTS writeup placeholder — add a second paragraph here]' },
    ],
    gallery: placeholders('beat-the-stigma', 'Beat the Stigma', 6),
  },
]

export function findEvent(slug: string) {
  return events.find((event) => event.slug === slug)
}
