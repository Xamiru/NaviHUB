import { definePolity } from '../../schema'

export default definePolity({
  id: 'abbasid-caliphate',
  names: [
    { text: 'Abbasid Caliphate', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'caliphate',
  start: {
    alts: [
      {
        value: { d: '0750' },
        cites: [
          {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '8' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1258' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          },
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          }
        ]
      }
    ]
  },
  regions: ['mena', 'iran'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:baghdad',
      cites: [
        {
          source: 'loc-iran-country-study-1987',
          loc: { section: 'Islamic Conquest', para: '9' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 12536 }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Map_of_the_Abbasid_Caliphate_in_1180_CE.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Abbasid_Caliphate_in_1180_CE.png',
    credit: { creator: 'Demis MAP server' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Abbasids, who overthrew the Umayyads in 750, while sympathetic to the Iranian Shias, were clearly an Arab dynasty.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/9.htm' }
        },
        {
          id: 'q2',
          text: 'The Abbasids established their capital at Baghdad.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '9' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/9.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'As the power of the Abbasid caliphs diminished, a series of independent and indigenous dynasties rose in various parts of Iran, some with considerable influence and power.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '10' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/9.htm' }
        },
        {
          id: 'q4',
          text: 'Shortly thereafter the real power of the Abbasid caliphs began to wane; eventually they became religious figureheads while the warrior slaves ruled.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '10' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/9.htm' }
        }
      ]
    }
  ]
})
