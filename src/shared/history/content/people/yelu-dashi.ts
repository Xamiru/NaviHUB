import { definePerson } from '../../schema'

export default definePerson({
  id: 'yelu-dashi',
  names: [
    { text: 'Yelü Dashi', lang: 'en', role: 'primary' },
    {
      text: 'Yelü Daši',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '5' } }
      ]
    },
    { text: '耶律大石', lang: 'zh', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1087' },
        cites: [
          {
            source: 'loc-name-authority-yelu-dashi',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1143' },
        cites: [
          { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } },
          {
            source: 'loc-name-authority-yelu-dashi',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'east-asia'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Gurkhan',
      polity: 'polity:qara-khitai',
      start: {
        alts: [
          {
            value: { d: '1124' },
            cites: [
              {
                source: 'iranica-vasary-qara-ketay',
                loc: { section: 'QARĀ ḴEṬĀY', para: '5' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1143' },
            cites: [
              {
                source: 'iranica-vasary-qara-ketay',
                loc: { section: 'QARĀ ḴEṬĀY', para: '5' }
              },
              {
                source: 'iranica-vasary-qara-ketay',
                loc: { section: 'QARĀ ḴEṬĀY', para: '10' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '5' } },
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '6' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'During the years immediately prior to 1124, many Qitans submitted to the Jurchens; others, by contrast, chose to flee westward under the crown prince Yelü Daši. Within two decades, members of this fugitive Qitan party had conquered the whole of Turkestan and had imposed upon the more distant Khwarazmians a hefty annual tribute.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Chinese sources describe Yelü Daši as a talented statesman who did his best to save the sinking ship of the ruling house.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q3',
          text: 'In 1129, Yelü Daši deemed it appropriate to come forward with his large-scale plans, and he put them forward to his subjects who had joined him in his long migration.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q4',
          text: 'Daši set out for his western campaign and conquest.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    }
  ]
})
