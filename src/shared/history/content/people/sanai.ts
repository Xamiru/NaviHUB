import { definePerson } from '../../schema'

export default definePerson({
  id: 'sanai',
  names: [
    { text: 'Sanai', lang: 'en', role: 'primary' },
    {
      text: 'Sanāʾi',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '1' } }
      ]
    },
    {
      text: 'Majdud b. Ādam Ḡaznavi',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '1' } }
      ]
    },
    { text: 'سنایی غزنوی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1087', approx: true },
        cites: [
          { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '3' } }
        ]
      },
      {
        value: { d: '1090' },
        cites: [
          { source: 'loc-name-authority-sanai', loc: { section: 'MARC fields 046 and 100' } }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1091' },
        cites: [
          { source: 'loc-name-authority-sanai', loc: { section: 'MARC fields 046 and 100' } }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1045' },
        cites: [
          { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '3' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Faṣiḥ al-Din Ḵwāfi' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1130' },
        cites: [
          { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '3' } },
          {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '15' }
          }
        ]
      },
      {
        value: { d: '1131-07-09' },
        cites: [
          { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '8' } }
        ]
      },
      {
        value: { d: '1150', approx: true },
        cites: [
          { source: 'loc-name-authority-sanai', loc: { section: 'MARC fields 046 and 100' } }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      }
    ]
  },
  bornIn: {
    ref: 'place:ghazni',
    cites: [
      { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '1' } }
    ]
  },
  diedIn: {
    ref: 'place:ghazni',
    cites: [
      { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '1' } }
    ]
  },
  regions: ['south-asia', 'iran'],
  roles: ['writer'],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'As a writer of mathnavis, Sanāʾi is best known for his long didactic poem, which is usually known by its Arabic title Ḥadiqat al-ḥaqiqa wa-šariʿat al-ṭariqa (The Garden of Truth and the Law of the Right Path).',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanai-poet'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Nothing much is known about his social background and formal education beyond the fact that according to a prose introduction to the Ḥadiqat al-ḥaqiqa his father Ādam was a teacher (moʿallem).',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanai-poet'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Sanāʾi already acquired a great reputation as a religious poet during his lifetime.',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanai-poet'
          }
        },
        {
          id: 'q4',
          text: 'For the first time in his career, Sanāʾi drew the attention of a royal patron when the Ghaznavid Sultan Bahrāmšāh invited him to join his court.',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanai-poet'
          }
        },
        {
          id: 'q5',
          text: 'His tomb in Ghazna, marked by a structure erected in modern times, has for centuries been a place of pilgrimage.',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '9' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanai-poet'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q6',
          text: 'The poetical works of Sanāʾi include the entire range of forms current in classical Persian poetry.',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-sanai', loc: { section: 'SANĀʾI', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanai-poet'
          }
        }
      ]
    }
  ]
})
