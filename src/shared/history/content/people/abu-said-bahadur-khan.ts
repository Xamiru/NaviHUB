import { definePerson } from '../../schema'

export default definePerson({
  id: 'abu-said-bahadur-khan',
  names: [
    { text: 'Abu Said Bahadur Khan', lang: 'en', role: 'primary' },
    {
      text: 'Abū Saʿīd Bahādor Khan',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
        }
      ]
    },
    {
      text: 'Bū Saʿīd',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
        }
      ]
    },
    { text: 'ابوسعید بهادرخان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1305-06-02' },
        cites: [
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1335-11-30' },
        cites: [
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Il-khan',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1317-04', notAfter: '1317-05' },
            cites: [
              {
                source: 'iranica-jackson-abu-said-bahador-khan',
                loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
              }
            ],
            heldBy: [
              {
                kind: 'scholar',
                name: 'Ḥamd-Allāh Mostawfi',
                ref: 'person:hamdallah-mustawfi'
              }
            ]
          },
          {
            value: { d: '1317-07-05' },
            cites: [
              {
                source: 'iranica-jackson-abu-said-bahador-khan',
                loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Maḥmūd Āmolī' }
            ]
          },
          {
            value: { d: '1317-08-16' },
            cites: [
              {
                source: 'iranica-jackson-abu-said-bahador-khan',
                loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Moḥammad Šabānkāraʾī' }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1335-11-30' },
            cites: [
              {
                source: 'iranica-jackson-abu-said-bahador-khan',
                loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
        },
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
        }
      ]
    }
  ],
  family: [
    {
      person: 'person:oljeitu',
      rel: 'parent',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/In_the_Court_of_Abu_Sa%CA%BFid%2C_folio_from_a_manuscript_of_Nigaristan%2C_Iran%2C_probably_Shiraz%2C_dated_1573-74.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:In_the_Court_of_Abu_Sa%CA%BFid,_folio_from_a_manuscript_of_Nigaristan,_Iran,_probably_Shiraz,_dated_1573-74.jpg',
    credit: { institution: 'Aga Khan Museum' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ABŪ SAʿĪD BAHĀDOR KHAN, ʿALĀʾ-AL-DONYĀ-WA’L-DĪN, ninth Il-khan of Iran, the son and successor of Öljeitü (Ūlǰāytū).',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q2',
          text: 'He was born of Ḥāǰǰī Ḵātūn at Ūǰān on 8 Ḏu’l-qaʿda 704/2 June 1305 and subsequently became his father’s sole heir through the deaths of his elder brothers.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Abū Saʿīd now personally assumed the reigns of government, ably assisted for the remainder of his lifetime by the new vizier, Rašīd-al-dīn’s son Ḡīāṯ-al-dīn Moḥammad.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q4',
          text: 'But in a fierce engagement not far from Mīāna on 1 Jomādā I 719/20 June 1319 they were routed, thanks to the personal intervention of the Il-khan, whose troops had been on the point of flight, and the two rebel leaders were captured and cruelly executed in Solṭānīya. From this episode dates Abū Saʿīd’s assumption of the style of Bahādor (“hero”).',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q5',
          text: 'Foreign relations during Abū Saʿīd’s reign wear, in certain respects, a markedly different appearance from those of his predecessors.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    },
    {
      kind: 'later-life',
      quotes: [
        {
          id: 'q6',
          text: 'Ebn Baṭṭūṭa, who claims to have seen Abū Saʿīd as a young man in Baghdad, describes him as “the most beautiful of God’s creatures in features”',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q7',
          text: 'He is depicted as a cultured prince, who wrote a good hand in both the Mongol and the Arabic scripts and had achieved skill as a musician, and he was, moreover, the only Il-khan to compose Persian poetry, of which two specimens are preserved in the Tārīḵ-e Šayḵ Oways',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q8',
          text: 'At his death Abū Saʿīd left no issue by any of his numerous wives, though Delšād Ḵātūn was to give birth to a daughter seven months later.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q9',
          text: 'It was believed that he had been poisoned by Baḡdād Ḵātūn, whom he had neglected of late in favor of her niece, Demašq Ḵᵛāǰa’s daughter Delšād Ḵātūn.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q10',
          text: 'In Aharī’s words, for example, “the time of his government was the best period of the domination of the Mongols”',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q11',
          text: 'Later 8th/14th century writers therefore looked back on Abū Saʿīd’s reign as a golden age.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    }
  ]
})
