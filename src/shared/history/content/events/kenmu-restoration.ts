import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'kenmu-restoration',
  names: [
    {
      text: 'Kenmu Restoration',
      lang: 'en',
      role: 'primary',
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } }
      ]
    },
    {
      text: 'Kemmu Restoration',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'reform',
  start: {
    alts: [
      {
        value: { d: '1333' },
        cites: [
          { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1336' },
        cites: [
          { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 3,
  places: [
    {
      ref: 'place:kyoto',
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } }
      ]
    },
    {
      ref: 'place:kamakura',
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kamakura-shogunate',
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:go-daigo',
      role: 'leader',
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } }
      ]
    },
    {
      name: 'Ashikaga Takauji',
      role: 'commander',
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:mongol-invasions-of-japan',
      rel: 'related',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '3' }
        }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In 1331 the bakufu exiled Go-Daigo, but loyalist forces rebelled. They were aided by Ashikaga Takauji (1305-58), a constable who turned against Kamakura when dispatched to put down Go-Daigo\'s rebellion. At the same time, another eastern chieftain rebelled against the bakufu, which quickly disintegrated, and the Hojo were defeated.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        },
        {
          id: 'q2',
          text: 'In the swell of victory, Go-Daigo endeavored to restore imperial authority and tenth-century Confucian practices. This period of reform, known as the Kemmu Restoration (1333-36), aimed at strengthening the position of the emperor and reasserting the primacy of the court nobles over the bushi.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        },
        {
          id: 'q3',
          text: 'The reality, however, was that the forces who had arisen against Kamakura had been set on defeating the Hojo, not on supporting the emperor.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q4',
          text: 'To further weaken the Kyoto court, the bakufu decided to allow two contending imperial lines--known as the Southern Court or junior line and the Northern Court or senior line--to alternate on the throne.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'Ashikaga Takauji finally sided with the Northern Court in a civil war against the Southern Court represented by Go-Daigo.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        },
        {
          id: 'q6',
          text: 'The long War Between the Courts lasted from 1336 to 1392.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Emperor_Godaigo_by_Monkan-b%C5%8D_K%C5%8Dshin.jpg/1280px-Emperor_Godaigo_by_Monkan-b%C5%8D_K%C5%8Dshin.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Emperor_Godaigo_by_Monkan-b%C5%8D_K%C5%8Dshin.jpg',
    credit: { creator: 'Monkan-bō Kōshin' },
    license: { id: 'public-domain' }
  }
})
