import { definePolity } from '../../schema'

export default definePolity({
  id: 'sarbadars',
  names: [
    { text: 'Sarbadars', lang: 'en', role: 'primary' },
    {
      text: 'Sarbedārs',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-20',
  polityType: 'emirate',
  start: {
    alts: [
      {
        value: { d: '1337' },
        cites: [
          { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1380', approx: true, notAfter: '1389' },
        cites: [
          { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '1' } }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:sabzevar',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '1' } }
      ]
    }
  ],
  predecessors: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '10' } }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 1931074 }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Sarbadars_%28greatest_extent%29.svg',
    page: 'https://commons.wikimedia.org/wiki/File:Sarbadars_(greatest_extent).svg',
    credit: { creator: 'Ali Zifan' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'SARBEDĀRS (lit. “Head givers”), a religious movement in northern Khorāsān and eastern Māzandarān that led to the establishment of a dynasty of local rulers based in Sabzevār in the district of Bayhaq, northeastern Iran.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'The alliance between the Sarbedārs and the Šayḵis proved short-lived.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '18' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        },
        {
          id: 'q3',
          text: 'Ḵvāja ʿAli Češomi’s administrative reforms led the region to prosperity',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '27' } },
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
