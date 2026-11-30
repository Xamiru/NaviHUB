import { definePerson } from '../../schema'

export default definePerson({
  id: 'alauddin-khalji',
  names: [
    { text: 'Alauddin Khalji', lang: 'en', role: 'primary' },
    {
      text: 'Ala-ud-Din',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-india-country-study-1995',
          loc: { section: 'The Coming of Islam', para: '2' }
        }
      ]
    },
    { text: 'علاءالدین خلجی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1315' },
        cites: [
          {
            source: 'loc-name-authority-ala-al-din-khalji',
            loc: { section: 'MARC fields 046 and 100' }
          },
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Sultan of Delhi',
      polity: 'polity:delhi-sultanate',
      start: {
        alts: [
          {
            value: { d: '1296' },
            cites: [
              {
                source: 'loc-india-country-study-1995',
                loc: { section: 'The Coming of Islam', para: '2' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1315' },
            cites: [
              {
                source: 'loc-india-country-study-1995',
                loc: { section: 'The Coming of Islam', para: '2' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'loc-india-country-study-1995',
          loc: { section: 'The Coming of Islam', para: '2' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Portrait_of_Sultan_%27Ala-ud-Din%2C_Padshah_of_Delhi.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Sultan_%27Ala-ud-Din,_Padshah_of_Delhi.jpg',
    credit: { institution: 'The Metropolitan Museum of Art' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Khalji Dynasty under Ala-ud-Din (r. 1296-1315) succeeded in bringing most of South India under its control for a time, although conquered areas broke away quickly.',
          lang: 'en',
          cite: {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/india/10.htm' }
        }
      ]
    }
  ]
})
