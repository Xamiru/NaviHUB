import { definePerson } from '../../schema'

export default definePerson({
  id: 'berkyaruq',
  names: [
    { text: 'Berkyaruq', lang: 'en', role: 'primary' },
    {
      text: 'Barkīāroq',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } }
      ]
    },
    {
      text: 'Barkyāroq',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-daftary-hasan-sabbah',
          loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
        }
      ]
    },
    { text: 'برکیارق', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  family: [
    {
      person: 'person:malik-shah-i',
      rel: 'parent',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } }
      ]
    }
  ],
  born: {
    alts: [
      {
        value: { d: '1079' },
        cites: [
          {
            source: 'loc-name-authority-berkyaruk',
            loc: { section: 'Berkyaruk, Sultan of the Seljuks, 1079-1104' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1105' },
        cites: [
          { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } },
          { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '3' } }
        ]
      },
      {
        value: { d: '1104' },
        cites: [
          {
            source: 'loc-name-authority-berkyaruk',
            loc: { section: 'Berkyaruk, Sultan of the Seljuks, 1079-1104' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress (country studies)' }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Sultan of the Great Seljuks',
      polity: 'polity:great-seljuk-empire',
      start: {
        alts: [
          {
            value: { d: '1092' },
            cites: [
              {
                source: 'iranica-bosworth-barkiaroq',
                loc: { section: 'BARKĪĀROQ', para: '1' }
              }
            ]
          },
          {
            value: { d: '1094' },
            cites: [
              {
                source: 'iranica-daftary-hasan-sabbah',
                loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Farhad Daftary', discipline: 'historian' }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1105' },
            cites: [
              {
                source: 'iranica-bosworth-barkiaroq',
                loc: { section: 'BARKĪĀROQ', para: '1' }
              },
              {
                source: 'iranica-daftary-hasan-sabbah',
                loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } },
        {
          source: 'iranica-daftary-hasan-sabbah',
          loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Anonymous_-_The_Seljuk_Sultan_Barkiaruq%28_r.1093%E2%80%931104%29%2C_the_son_of_Malikshah_%28r._1072%E2%80%931092%29%2C_from_a_Manuscript_of_Hafiz-i_Abru%E2%80%99s_Majma%E2%80%99_al-tawarikh_-_1952.51.9_-_Yale_University_Art_Gallery.jpg/1280px-thumbnail.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Anonymous_-_The_Seljuk_Sultan_Barkiaruq(_r.1093%E2%80%931104),_the_son_of_Malikshah_(r._1072%E2%80%931092),_from_a_Manuscript_of_Hafiz-i_Abru%E2%80%99s_Majma%E2%80%99_al-tawarikh_-_1952.51.9_-_Yale_University_Art_Gallery.jpg',
    credit: { institution: 'Yale University Art Gallery' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'BARKĪĀROQ, ROKN-AL-DĪN ABU’L-MOẒAFFAR B. MALEKŠĀH, Great Saljuq sultan (r. 485-98/1092-1105).',
          lang: 'en',
          cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/barkiaroq'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Having grown weary of the general threat of the Ismaʿilis to Saljuq rule, Barkyāroq and Sanjar now agreed to check, in their respective territories, the rising power of the Ismaʿilis.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q3',
          text: 'This strategy was more effectively pursued, however, by Moḥammad Tapar (498-511/1105-18) who, in 503/1109, initiated a major and prolonged campaign against Alamut itself.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    }
  ]
})
