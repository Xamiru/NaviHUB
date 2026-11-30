import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'khwarazmshah-qara-khitai-war',
  names: [
    { text: 'Khwarazmshah-Qara Khitai war', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1210' },
        cites: [
          { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1217' },
        cites: [
          { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '14' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia'],
  prominence: 3,
  places: [
    {
      ref: 'place:samarkand',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '14' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    },
    {
      ref: 'polity:qara-khitai',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    }
  ],
  sides: [
    {
      key: 'khwarazmshahs',
      name: 'The Khwarazmians',
      polity: 'polity:khwarazmian-empire',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    },
    {
      key: 'qara-khitai',
      name: 'The Qarā Ḵeṭāy army',
      polity: 'polity:qara-khitai',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:muhammad-ii-of-khwarazm',
      role: 'leader',
      side: 'khwarazmshahs',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    },
    {
      name: 'Tāyanku',
      role: 'commander',
      side: 'qara-khitai',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    },
    {
      name: 'Yelü Zhilugu',
      role: 'head-of-state',
      side: 'qara-khitai',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-qatwan',
      rel: 'preceded-by',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    },
    {
      ref: 'event:mongol-invasion-of-the-khwarazmian-empire',
      rel: 'related',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '14' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The last Qarā Ḵeṭāy Gurkhan, Yelü Zhilugu (r. 1178-1211), was confronted by dual threats both from a resurgent Khwarazmian power under Sultan ʿAlāʾ-al-Din Moḥammad (r. 596-617/1200-20) in the west and the conquering Mongols in the east.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Khwarazm had only a loose dependence on the Qarā Ḵeṭāy, to whom they paid tribute.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '18' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'Soon the whole of Transoxania lay under the control of the Ḵᵛārazmšāh, who placed his governors in the newly conquered land',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q4',
          text: 'After the Khwarazmian victory over the Qarā Ḵeṭāy at Talas in 1210, Küčlüg took the reins of authority and ruled as the last Gurkhan until his death in 610/1213, when the realm was taken over by the Naimans.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '14' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1210' },
            cites: [
              {
                source: 'iranica-vasary-qara-ketay',
                loc: { section: 'QARĀ ḴEṬĀY', para: '13' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'The final decay began in 1210, when, in a battle near the Talas River, the Qarā Ḵeṭāy army, under the command of Tāyanku, was defeated by the Khwarazmians.',
        lang: 'en',
        cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/qara-ketay'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1217' },
            cites: [
              {
                source: 'iranica-vasary-qara-ketay',
                loc: { section: 'QARĀ ḴEṬĀY', para: '14' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Küčlüg could not resist for long; in 1217 he was captured and beheaded by the Mongols, and the Naiman rule in Central Asia came to an end',
        lang: 'en',
        cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '14' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/qara-ketay'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Map_of_the_Khwarazmian_Empire_and_the_Mongol_Federation_circa_1200_CE.png/1280px-Map_of_the_Khwarazmian_Empire_and_the_Mongol_Federation_circa_1200_CE.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Khwarazmian_Empire_and_the_Mongol_Federation_circa_1200_CE.png',
    credit: { creator: 'Ktrinko' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
