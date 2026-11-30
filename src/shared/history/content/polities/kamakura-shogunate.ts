import { definePolity } from '../../schema'

export default definePolity({
  id: 'kamakura-shogunate',
  names: [
    { text: 'Kamakura shogunate', lang: 'en', role: 'primary' },
    {
      text: 'Kamakura bakufu',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  polityType: 'confederation',
  start: {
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
  end: {
    alts: [
      {
        value: { d: '1333' },
        cites: [
          {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '2' }
          },
          { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:kamakura',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 736839 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Kamakura period (1185-1333) marks the transition to the Japanese "medieval" era, a nearly 700-year period in which the emperor, the court, and the traditional central government were left intact but were largely relegated to ceremonial functions.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/11.htm' }
        },
        {
          id: 'q2',
          text: 'Once Minamoto Yoritomo had consolidated his power, he established a new government at his family home in Kamakura.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/11.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Despite a strong beginning, Yoritomo failed to consolidate the leadership of his family on a lasting basis.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/11.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The adoption of Japan\'s first military code of law--the Joei Code--in 1232 reflected the profound transition from court to militarized society.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'KAMAKURA AND MUROMACHI PERIODS', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/11.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'The Mongol war had been a drain on the economy, and new taxes had to be levied to maintain defensive preparations for the future.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Seated_Portrait_of_Minamoto_no_Yoritomo_Tokyo_National_Museum_1.jpg/1280px-Seated_Portrait_of_Minamoto_no_Yoritomo_Tokyo_National_Museum_1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Seated_Portrait_of_Minamoto_no_Yoritomo_Tokyo_National_Museum_1.jpg',
    credit: { institution: 'Tokyo National Museum' },
    license: { id: 'cc-by', version: '4.0', url: 'https://creativecommons.org/licenses/by/4.0' }
  }
})
