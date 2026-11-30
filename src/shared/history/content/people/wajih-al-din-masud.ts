import { definePerson } from '../../schema'

export default definePerson({
  id: 'wajih-al-din-masud',
  names: [
    { text: 'Wajih al-Din Masud', lang: 'en', role: 'primary' },
    {
      text: 'Wajih-al-Din Masʿud',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
      ]
    },
    { text: 'وجیه‌الدین مسعود', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1343-04' },
        cites: [
          { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '17' } }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['revolutionary', 'politician'],
  offices: [
    {
      title: 'Leader of the Sarbadars',
      polity: 'polity:sarbadars',
      start: {
        alts: [
          {
            value: { d: '1338-06' },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1343-04' },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '17' } }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '13' } },
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '17' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Masʿud, who succeeded his brother, is believed to have been the political head of the movement.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'In order to strengthen his fragile grassroots authority, he decided to broaden his popular support by means of the prestige of Šayḵ Ḥasan Juri, a disciple of Šayḵ Ḵalifa, a Shiʿite dervish from Māzandarān',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q3',
          text: 'Masʿud lost a great number of men, and he himself was taken prisoner and executed in April 1343/Ḏu’l-qaʿda 743',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '17' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        },
        {
          id: 'q4',
          text: 'He then attempted the conquest of Māzandarān, but this ended in disaster.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '17' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    }
  ]
})
