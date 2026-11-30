import { definePolity } from '../../schema'

export default definePolity({
  id: 'ayyubid-sultanate',
  names: [
    { text: 'Ayyubid sultanate', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  polityType: 'sultanate',
  start: {
    alts: [
      {
        value: { d: '1171', approx: true },
        cites: [
          {
            source: 'iranica-daftary-fatimids-relations-with-persia',
            loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
          },
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '34' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1260' },
        cites: [
          {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '6' }
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 2,
  cshapes: [
    { set: 'early', code: 180114 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Saladin inflicted Islam\'s mightiest blows against the Crusaders, raised Muslim pride and self-respect, and founded the Ayyubid dynasty, which governed Egypt until 1260.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'When Saladin died of malaria in 1192, his rule extended from the Tigris River to North Africa and south to the Sudan. Saladin\'s death brought this unity to an end. His Ayyubid successors quarreled among themselves, and Syria broke into small dynasties centered in Aleppo, Hamah, Homs, and Damascus.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '7' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'By the fourteenth century, after repelling repeated invasions by Mongols from the north, the Mamluk sultans of Egypt, successors to the Ayyubids, ruled from the Nile to the Euphrates.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '7' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/C._1190_Western_Asia_Saladin.jpg/1280px-C._1190_Western_Asia_Saladin.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:C._1190_Western_Asia_Saladin.jpg',
    credit: { creator: 'W. & A. K. Johnston' },
    license: { id: 'public-domain' }
  }
})
