import type { ListKind } from '@shared/types'

// The tile shape each list kind's artwork wants: covers and photos are
// portraits, logos and crests must never be cropped, clips are frames, and
// matches have no image at all.
export type EntryShape = 'portrait' | 'logo' | 'frame' | 'text'

export const ENTRY_SHAPE: Record<ListKind, EntryShape> = {
  media: 'portrait',
  person: 'portrait',
  character: 'portrait',
  company: 'logo',
  wrestlingEvent: 'portrait',
  wrestlingMatch: 'text',
  wrestlingWrestler: 'portrait',
  wrestlingClip: 'frame',
  footballCompetition: 'logo',
  footballTeam: 'logo',
  footballPerson: 'portrait',
  footballMatch: 'text'
}

// Aspect class for a tile of each shape (text tiles reuse the portrait box so
// a grid stays even).
export const SHAPE_ASPECT: Record<EntryShape, string> = {
  portrait: 'aspect-[2/3]',
  logo: 'aspect-square',
  frame: 'aspect-video',
  text: 'aspect-[2/3]'
}
