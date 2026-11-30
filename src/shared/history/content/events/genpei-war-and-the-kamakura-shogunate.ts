import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'genpei-war-and-the-kamakura-shogunate',
  names: [
    { text: 'Genpei War and the Kamakura Shogunate', lang: 'en', role: 'primary' },
    {
      text: 'Genpei War',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'The Rise of the Military Class', para: '6' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1180' },
        cites: [
          {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'The Rise of the Military Class', para: '6' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1185' },
        cites: [
          {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'The Rise of the Military Class', para: '6' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:kamakura',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'The Rise of the Military Class', para: '6' }
        }
      ]
    },
    {
      ref: 'place:kyoto',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kamakura-shogunate',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'minamoto',
      name: 'The Minamoto',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'The Rise of the Military Class', para: '6' }
        }
      ]
    },
    {
      key: 'taira',
      name: 'The Taira',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'The Rise of the Military Class', para: '6' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'Minamoto Yoritomo',
      role: 'leader',
      side: 'minamoto',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'The Rise of the Military Class', para: '6' }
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
          text: 'Finally, Minamoto Yoritomo (1147-99) rose from his headquarters at Kamakura (in the Kanto region, southwest of modern Tokyo) to defeat the Taira, and with them the child emperor they controlled, in the Genpei War (1180-85).',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'The Rise of the Military Class', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/10.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Decline in food production, growth of the population, and competition for resources among the great families all led to the gradual decline of Fujiwara power and gave rise to military disturbances in the mid-tenth and eleventh centuries.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'The Rise of the Military Class', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/10.htm' }
        },
        {
          id: 'q3',
          text: 'A struggle for succession in the mid-twelfth century gave the Fujiwara an opportunity to regain their former power.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'The Rise of the Military Class', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/10.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'After confiscating Taira estates in central and western Japan, he had the imperial court appoint stewards for the estates and constables for the provinces.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/11.htm' }
        },
        {
          id: 'q5',
          text: 'He called his government a bakufu (tent government), but because he was given the title seii taishogun by the emperor, the government is often referred to in Western literature as the shogunate.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/11.htm' }
        },
        {
          id: 'q6',
          text: 'The Kamakura bakufu was not a national regime, however, and although it controlled large tracts of land, there was strong resistance to the stewards.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/11.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1086' },
            cites: [
              {
                source: 'loc-japan-country-study-1994',
                loc: { section: 'The Rise of the Military Class', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'The period from 1086 to 1156 was the age of supremacy of the Incho and of the rise of the military class throughout the country.',
        lang: 'en',
        cite: {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'The Rise of the Military Class', para: '5' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/10.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1185' },
            cites: [
              {
                source: 'loc-japan-country-study-1994',
                loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'The Kamakura period (1185-1333) marks the transition to the Japanese "medieval" era, a nearly 700-year period in which the emperor, the court, and the traditional central government were left intact but were largely relegated to ceremonial functions.',
        lang: 'en',
        cite: {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '2' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/japan/11.htm' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/AntokuTennou_Engi.7%268_Dannoura_Kassen.jpg/1280px-AntokuTennou_Engi.7%268_Dannoura_Kassen.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:AntokuTennou_Engi.7%268_Dannoura_Kassen.jpg',
    credit: { creator: 'Tosa Mitsunobu' },
    license: { id: 'public-domain' }
  }
})
