import { definePolity } from '../../schema'

export default definePolity({
  id: 'almohad-caliphate',
  names: [
    { text: 'Almohad caliphate', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  polityType: 'caliphate',
  start: {
    alts: [
      {
        value: { d: '1150', approx: true },
        cites: [
          {
            source: 'loc-spain-country-study-1988',
            loc: { section: 'CASTILE AND ARAGON', para: '8' }
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 3,
  cshapes: [
    { set: 'early', code: 199688 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Almoravid state fell apart by the mid-twelfth century under pressure from another religious group, the Almohads, who extended their control from Morocco to Spain and made Seville their capital.',
          lang: 'en',
          cite: {
            source: 'loc-spain-country-study-1988',
            loc: { section: 'CASTILE AND ARAGON', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/spain/6.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q2',
          text: 'Ferdinand III took Seville in 1248, reducing Al Andalus to the amirate of Granada, which had bought its safety by betraying the Almohads\' Spanish capital.',
          lang: 'en',
          cite: {
            source: 'loc-spain-country-study-1988',
            loc: { section: 'CASTILE AND ARAGON', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/spain/6.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/43/Almohad1200.png',
    page: 'https://commons.wikimedia.org/wiki/File:Almohad1200.png',
    credit: { creator: 'Gabagool' },
    license: { id: 'cc-by', version: '3.0', url: 'https://creativecommons.org/licenses/by/3.0' }
  }
})
