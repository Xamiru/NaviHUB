import { definePolity } from '../../schema'

export default definePolity({
  id: 'kingdom-of-jerusalem',
  names: [
    { text: 'Kingdom of Jerusalem', lang: 'en', role: 'primary' },
    {
      text: 'Latin Kingdom of Jerusalem',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'kingdom',
  start: {
    alts: [
      {
        value: { d: '1100' },
        cites: [
          { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '16' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1291' },
        cites: [
          { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:jerusalem',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 55502 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Between 1097 and 1144 Crusaders established the principalities of Edessa (in northeast modern Syria), Antioch, Tripoli, and the Latin Kingdom of Jerusalem.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '4' }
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
          text: 'Zangi took Edessa in 1144 and his son, Nur ad Din (light of the faith), secured Damascus, extending the realm from Aleppo to Mosul.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '4' }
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
          text: 'The Crusaders were not completely evicted from Palestine, however, until 1291 when they were driven out of Acre.',
          lang: 'en',
          cite: { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/israel/6.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Map_Crusader_states_1135-en.svg/1280px-Map_Crusader_states_1135-en.svg.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_Crusader_states_1135-en.svg',
    credit: { creator: 'MapMaster' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' }
  }
})
