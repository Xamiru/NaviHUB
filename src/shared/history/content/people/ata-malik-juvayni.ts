import { definePerson } from '../../schema'

export default definePerson({
  id: 'ata-malik-juvayni',
  names: [
    { text: 'Ata-Malik Juvayni', lang: 'en', role: 'primary' },
    {
      text: 'ʿAlāʾ-al-Din ʿAṭā-Malek Jovayni',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-lane-jovayni-ala-al-din',
          loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '1' }
        }
      ]
    },
    { text: 'عطاملک جوینی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1226' },
        cites: [
          {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1283' },
        cites: [
          {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['scholar', 'politician', 'writer'],
  offices: [
    {
      title: 'Governor of Baghdad',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1259' },
            cites: [
              {
                source: 'iranica-lane-jovayni-ala-al-din',
                loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '6' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-lane-jovayni-ala-al-din',
          loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '6' }
        },
        {
          source: 'iranica-iraq-ii-iii-mongols-to-safavids',
          loc: { section: 'IRAQ ii – iii. FROM THE MONGOLS TO THE SAFAVIDS', para: '9' }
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
          text: 'JOVAYNI, ʿALĀʾ-AL-DIN ʿAṬĀ-MALEK b. Moḥammad (b. 1226, d. Moḡān, 1283), the governor of Iraq under the Il-khanids and the author of Tāriḵ-e jahān-gošāy, a major primary source for the history of Central Asia and the Mongol conquests of Persia during the 12th and 13th centuries.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'ʿAṭā-Malek had been in continuous service with the Mongols for about ten years when his father died in 1253, and he was already exceptionally well traveled',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        },
        {
          id: 'q3',
          text: 'Under Hulāgu,ʿAṭā-Malek steadily rose in power, and in 1257 he marched with the new king to besiege Baghdad.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        },
        {
          id: 'q4',
          text: 'ʿAṭā-Malek, oversaw the re-building of Baghdad and a period of stability and prosperity returned to Iran as the benefits of the Pax mongolica and the close links with China began to be felt.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q5',
          text: 'ʿAṭā-Malek began his Tāriḵ-e jahāngošāy at the age of thirty, when he was not only well-traveled but also well read and versed in the literary arts of both Persian and Arabic.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        }
      ]
    },
    {
      kind: 'later-life',
      quotes: [
        {
          id: 'q6',
          text: 'As governor and brother of the grand vizier Ṣāḥeb Divān Šams-al-Din Moḥammad, ʿAṭā-Malek made enemies though not as many as might have been expected.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        },
        {
          id: 'q7',
          text: 'It was concerning this very vexing period from 1279, near the end of his life, that ʿAṭā-Malek chose once again to commit himself to writing.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        },
        {
          id: 'q8',
          text: 'The short reign of the Il-khan Aḥmad Takudār ([Tegüdar]; r. 1282-84) saw both Jovayni brothers back in favor.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        }
      ]
    }
  ]
})
