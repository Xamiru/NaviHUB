import { definePerson } from '../../schema'

export default definePerson({
  id: 'il-arslan',
  names: [
    { text: 'Il-Arslan', lang: 'en', role: 'primary' },
    {
      text: 'Il-Arslān',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '1' } }
      ]
    },
    { text: 'ایل‌ارسلان خوارزمشاه', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1172-03-07' },
        cites: [
          { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Khwarazmshah',
      polity: 'polity:khwarazmian-empire',
      start: {
        alts: [
          {
            value: { d: '1156-08-22' },
            cites: [
              {
                source: 'iranica-bosworth-il-arslan',
                loc: { section: 'IL-ARSLĀN', para: '2' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1172-03-07' },
            cites: [
              {
                source: 'iranica-bosworth-il-arslan',
                loc: { section: 'IL-ARSLĀN', para: '3' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '1' } },
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '2' } }
      ]
    }
  ],
  family: [
    {
      person: 'person:tekish',
      rel: 'child',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Il_Arslan_Mausoleum.JPG/1280px-Il_Arslan_Mausoleum.JPG',
    page: 'https://commons.wikimedia.org/wiki/File:Il_Arslan_Mausoleum.JPG',
    credit: { creator: 'SabinaCioboata' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Il-Arslān was now undeniably the most powerful ruler in the Islamic East.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/il-arslan'
          }
        },
        {
          id: 'q2',
          text: 'IL-ARSLĀN, ABU’L-FATḤ, Chorasmian king of the line of Anuštegin Ḡarčaʾi (r. 1156-72).',
          lang: 'en',
          cite: { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/il-arslan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'The imprisonment of the Saljuqid Sultan Sanjar by the Ghozz (see ḠOZZ) and his death in 1157 meant that Il-Arslān, who had been confirmed in his succession by the sultan just before his death, was in practice free to rule, under the light and distant overlordship of the Qara Khitay, as an independent ruler.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/il-arslan'
          }
        }
      ]
    }
  ]
})
