import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-las-navas-de-tolosa',
  names: [
    { text: 'Battle of Las Navas de Tolosa', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1212' },
        cites: [
          {
            source: 'loc-spain-country-study-1988',
            loc: { section: 'CASTILE AND ARAGON', para: '8' }
          }
        ]
      }
    ]
  },
  regions: ['europe', 'mena'],
  prominence: 3,
  places: [
    {
      ref: 'place:las-navas-de-tolosa',
      cites: [
        {
          source: 'loc-spain-country-study-1988',
          loc: { section: 'CASTILE AND ARAGON', para: '8' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:almohad-caliphate',
      cites: [
        {
          source: 'loc-spain-country-study-1988',
          loc: { section: 'CASTILE AND ARAGON', para: '8' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'almohads',
      name: 'The Almohads',
      polity: 'polity:almohad-caliphate',
      cites: [
        {
          source: 'loc-spain-country-study-1988',
          loc: { section: 'CASTILE AND ARAGON', para: '8' }
        }
      ]
    },
    {
      key: 'christian-states',
      name: 'The Christian states of the Reconquest',
      cites: [
        {
          source: 'loc-spain-country-study-1988',
          loc: { section: 'CASTILE AND ARAGON', para: '8' }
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
          text: 'The Almohads shared the crusading instincts of the Almoravids and posed an even greater military threat to the Christian states, but their expansion was stopped decisively in the epic battle of Las Navas de Tolosa (1212), a watershed in the history of the Reconquest.',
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
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Weakened by their disunity, the eleventh-century taifas fell piecemeal to the Castilians, who had reason to anticipate the completion of the Reconquest.',
          lang: 'en',
          cite: {
            source: 'loc-spain-country-study-1988',
            loc: { section: 'CASTILE AND ARAGON', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/spain/6.htm' }
        },
        {
          id: 'q3',
          text: 'When Toledo was lost in 1085, the alarmed amirs appealed for aid to the Almoravids, a militant Berber party of strict Muslims, who in a few years had won control of the Maghreb (northwest Africa).',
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
          id: 'q4',
          text: 'Muslim strength ebbed thereafter.',
          lang: 'en',
          cite: {
            source: 'loc-spain-country-study-1988',
            loc: { section: 'CASTILE AND ARAGON', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/spain/6.htm' }
        },
        {
          id: 'q5',
          text: 'Granada remained a Muslim state, but as a dependency of Castile.',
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
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Batalla_de_las_Navas_de_Tolosa%2C_por_Francisco_van_Halen.jpg/1280px-Batalla_de_las_Navas_de_Tolosa%2C_por_Francisco_van_Halen.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Batalla_de_las_Navas_de_Tolosa,_por_Francisco_van_Halen.jpg',
    credit: { institution: 'Museo del Prado', creator: 'Francisco de Paula Van Halen' },
    license: { id: 'public-domain' }
  }
})
