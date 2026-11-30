import { definePerson } from '../../schema'

export default definePerson({
  id: 'go-daigo',
  names: [
    { text: 'Go-Daigo', lang: 'en', role: 'primary' },
    { text: '後醍醐天皇', lang: 'ja', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1288' },
        cites: [
          {
            source: 'loc-name-authority-go-daigo',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1339' },
        cites: [
          {
            source: 'loc-name-authority-go-daigo',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Emperor of Japan',
      start: {
        alts: [
          {
            value: { d: '1318' },
            cites: [
              {
                source: 'loc-japan-country-study-1994',
                loc: { section: 'Civil War', para: '1' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1339' },
            cites: [
              {
                source: 'loc-japan-country-study-1994',
                loc: { section: 'Civil War', para: '1' }
              },
              {
                source: 'loc-name-authority-go-daigo',
                loc: { section: 'MARC fields 046 and 100' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Emperor_Go-Daigo.jpg/1280px-Emperor_Go-Daigo.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Emperor_Go-Daigo.jpg',
    credit: { creator: 'Gōshin' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Go-Daigo wanted to overthrow the bakufu, and he openly defied Kamakura by naming his own son his heir.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Early in the conflict, Go-Daigo was driven from Kyoto, and the Northern Court contender was installed by Ashikaga, who became the new shogun.',
          lang: 'en',
          cite: { source: 'loc-japan-country-study-1994', loc: { section: 'Civil War', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/14.htm' }
        }
      ]
    }
  ]
})
