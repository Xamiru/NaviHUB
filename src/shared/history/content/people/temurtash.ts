import { definePerson } from '../../schema'

export default definePerson({
  id: 'temurtash',
  names: [
    { text: 'Temürtāš', lang: 'en', role: 'primary' },
    { text: 'تیمورتاش', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1328-08' },
        cites: [
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '5' }
          },
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '6' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['military', 'politician'],
  offices: [
    {
      title: 'Viceroy of Rum',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1319' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '6' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '6' }
        }
      ]
    }
  ],
  family: [
    {
      person: 'person:amir-chupan',
      rel: 'parent',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '5' }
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
          text: 'Temürtāš, who had been viceroy of Rūm since the fall of Īrenjīn in 719/1319, had rebelled in 722/1322 but had been pardoned on the intervention of his father; his behavior back at court is alleged to have been responsible for the death of the vizier Tāj-al-Dīn ʿAlīšāh',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'In the winter of 722/1322-23 Čobān was obliged to march into Anatolia to discipline his rebellious son Temürtāš (Tīmūrtāš), and to bring him before Abū Saʿīd, who pardoned him',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '7' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q3',
          text: 'On hearing the news of the disgrace of his family, Temürtāš fled to the court of the Mamluk sultan, al-Malek al-Nāṣer Moḥammad, with a safe-conduct from his “brother” Aitamiš.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        },
        {
          id: 'q4',
          text: 'He received a warm reception in Cairo, but his own arrogant behavior, coupled with the entreaties of Abū Saʿīd, led al-Nāṣer to execute him in Ramażān or early Šawwāl 728/July-August 1328',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    }
  ]
})
