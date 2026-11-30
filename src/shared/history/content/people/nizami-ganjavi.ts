import { definePerson } from '../../schema'

export default definePerson({
  id: 'nizami-ganjavi',
  names: [
    { text: 'Nizami Ganjavi', lang: 'en', role: 'primary' },
    {
      text: 'Neẓāmi of Ganja',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-meneghini-correale-saljuqs-v-literature',
          loc: { section: 'SALJUQS v. Literature', para: '23' }
        }
      ]
    },
    { text: 'نظامی گنجوی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1140' },
        cites: [
          {
            source: 'loc-name-authority-nizami-ganjavi',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1141' },
        cites: [
          {
            source: 'loc-name-authority-nizami-ganjavi',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1202' },
        cites: [
          {
            source: 'loc-name-authority-nizami-ganjavi',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1203' },
        cites: [
          {
            source: 'loc-name-authority-nizami-ganjavi',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1208' },
        cites: [
          {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '23' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Daniela Meneghini Correale' }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  roles: ['writer'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Nizami_Ganjavi_mausoleum_in_Ganja%2C_Azerbaijan.JPG/1280px-Nizami_Ganjavi_mausoleum_in_Ganja%2C_Azerbaijan.JPG',
    page: 'https://commons.wikimedia.org/wiki/File:Nizami_Ganjavi_mausoleum_in_Ganja,_Azerbaijan.JPG',
    credit: { creator: 'Wertuose' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Neẓāmi of Ganja (d. 1208-9), one of the literary geniuses of the period, was also linked to the Ildeguzids while keeping a distance from court life and defending his own artistic freedom.',
          lang: 'en',
          cite: {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '23' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-v'
          }
        },
        {
          id: 'q2',
          text: 'He passed his entire life in Transcaucasia and he was on good terms with Ildeguz, Pahlavān Moḥammad and Qezel Arslān.',
          lang: 'en',
          cite: {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '23' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-v'
          }
        },
        {
          id: 'q3',
          text: 'In fact the poem Ḵosrow o Širin was dedicated to Pahlavān Moḥammad and Qezel Arslān.',
          lang: 'en',
          cite: {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '23' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-v'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q4',
          text: 'Masterpieces of the romantic epic came into being at the same time: first with Vis o Rāmin by Faḵr-al-Din Gorgāni and then, with the narrative poems of Neẓāmi (Ḵosrow o Širin, Leyli o Majnun and Haft Peykar ).',
          lang: 'en',
          cite: {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '34' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-v'
          }
        }
      ]
    }
  ]
})
