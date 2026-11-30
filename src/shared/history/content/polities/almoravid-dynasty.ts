import { definePolity } from '../../schema'

export default definePolity({
  id: 'almoravid-dynasty',
  names: [
    { text: 'Almoravid dynasty', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '1001', approx: true, notAfter: '1100' },
        cites: [
          {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'History', para: '3' }
          }
        ]
      }
    ]
  },
  end: {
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
  regions: ['mena', 'subsaharan-africa'],
  prominence: 3,
  cshapes: [
    { set: 'early', code: 75613 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In the eleventh century, following the breakup of the Sanhadja Confederation and a period of unrest and warfare among the Sanhadja Berbers, a small group of Sanhadja zealots established a religious center from which they preached a doctrine of Islamic reform and holy war.',
          lang: 'en',
          cite: {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'History', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mauritania/3.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'By 1090 the empire of the Almoravids--as the fundamentalist revolutionaries came to be known--extended from Spain to Senegal.',
          lang: 'en',
          cite: {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'History', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mauritania/3.htm' }
        },
        {
          id: 'q3',
          text: 'The Almoravids incorporated all of Al Andalus, except Zaragoza, into their North African empire.',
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
          text: 'Within forty years, however, the fervor and zeal of the original Almoravid reformers waned, and, at the same time, their foes to the north and south grew stronger.',
          lang: 'en',
          cite: {
            source: 'loc-mauritania-country-study-1987',
            loc: { section: 'History', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mauritania/3.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Map_Almoravid_empire-en.svg/1280px-Map_Almoravid_empire-en.svg.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_Almoravid_empire-en.svg',
    credit: { creator: 'Bamse' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' }
  }
})
