import { definePolity } from '../../schema'

export default definePolity({
  id: 'kingdom-of-georgia',
  names: [
    { text: 'Kingdom of Georgia', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'kingdom',
  start: {
    alts: [
      {
        value: { d: '1027', approx: true },
        cites: [
          {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'mena'],
  prominence: 3,
  capitals: [
    {
      ref: 'place:tbilisi',
      cites: [
        {
          source: 'loc-georgia-country-study-1994',
          loc: { section: 'Early History', para: '3' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 154667 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In A.D. 813, the Armenian prince Ashot I became the first of the Bagrationi family to rule Georgia. Ashot\'s reign began a period of nearly 1,000 years during which the Bagratids, as the house was known, ruled at least part of what is now Georgia.',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/georgia/3.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'Western and eastern Georgia were united under Bagrat V (r. 1027-72). In the next century, David IV (called the Builder, r. 1099-1125) initiated the Georgian golden age by driving the Turks from the country and expanding Georgian cultural and political influence southward into Armenia and eastward to the Caspian Sea.',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/georgia/3.htm' }
        },
        {
          id: 'q3',
          text: 'That era of unparalleled power and prestige for the Georgian monarchy concluded with the great literary flowering of Queen Tamar\'s reign (1184-1212). At the end of that period, Georgia was well known in the Christian West (and relied upon as an ally by the Crusaders).',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/georgia/3.htm' }
        },
        {
          id: 'q4',
          text: 'The Mongol invasion in 1236 marked the beginning of a century of fragmentation and decline.',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Occupation and Inclusion in the Russian Empire', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/georgia/4.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Tamar%27s_fresco_at_Vardzia.jpg/1280px-Tamar%27s_fresco_at_Vardzia.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Tamar%27s_fresco_at_Vardzia.jpg',
    credit: { institution: 'Vardzia monastery' },
    license: { id: 'public-domain' }
  }
})
