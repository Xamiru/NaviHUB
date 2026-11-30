import { definePerson } from '../../schema'

export default definePerson({
  id: 'alp-arslan',
  names: [
    { text: 'Alp Arslan', lang: 'en', role: 'primary' },
    {
      text: 'Mehmet ibn Daud',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '5' }
        }
      ]
    },
    {
      text: 'Alp Arslān',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } }
      ]
    },
    { text: 'آلپ ارسلان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  family: [
    {
      person: 'person:chaghri-beg',
      rel: 'parent',
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } }
      ]
    }
  ],
  born: {
    alts: [
      {
        value: { d: '1029' },
        cites: [
          { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } },
          {
            source: 'loc-name-authority-alp-arslan',
            loc: { section: 'Alp Arslan, Sultan of the Seljuks, 1029?-1072' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Ibn al-Athir', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1032', notAfter: '1033' },
        cites: [
          { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Bondārī', discipline: 'historian' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1072-11', notAfter: '1072-12' },
        cites: [
          { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Ibn al-Athir', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1073-01' },
        cites: [
          { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '9' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Claude Cahen', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1072-12-15' },
        cites: [
          {
            source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
            loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
          }
        ],
        heldBy: [
          { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Sultan of the Great Seljuks',
      polity: 'polity:great-seljuk-empire',
      start: {
        alts: [
          {
            value: { d: '1063' },
            cites: [
              {
                source: 'iranica-luther-alp-arslan',
                loc: { section: 'ALP ARSLĀN', para: '1' }
              },
              {
                source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
                loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '6' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1072' },
            cites: [
              {
                source: 'iranica-luther-alp-arslan',
                loc: { section: 'ALP ARSLĀN', para: '1' }
              }
            ]
          },
          {
            value: { d: '1073' },
            cites: [
              {
                source: 'iranica-luther-alp-arslan',
                loc: { section: 'ALP ARSLĀN', para: '9' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Claude Cahen', discipline: 'historian' }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } },
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '6' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Alp_Arslan_on_throne_Majma_al-Tawarikh_by_Hafiz_Abru_%28cropped%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Alp_Arslan_on_throne_Majma_al-Tawarikh_by_Hafiz_Abru_(cropped).png',
    credit: { institution: 'Christie’s', creator: 'Hafiz-i Abru' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ALP ARSLĀN (b. Moḥarram, 420/January-February, 1029 according to Ebn al-Aṯīr, IX, p. 476; in 424/1032-33 according to Bondārī, Histoire, p. 47), Saljuq sultan from 455/1063 until his death in Rabīʿ I, 465/November-December, 1072.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The new sultan’s first problem was to deal with his rebellious uncle Qotlomoš, who, having gathered a large army of Turkmans, had shut Kondorī up in Ray and devastated its environs.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q3',
          text: 'In Rabīʿ I, 456/February-March, 1064, he undertook a campaign in the northwest which resulted in significant gains at the expense of Byzantine Armenia; Neẓām-al-molk and the sultan’s son, Malekšāh, operated separately during part of the campaign, each taking a string of fortresses.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q4',
          text: 'In 458/1066 at Rāyegān he required his amirs to take oaths to Malekšāh as heir apparent, whose name he ordered added to the ḵoṭba throughout the empire.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q5',
          text: 'He hastened to meet the enemy with a relatively small contingent and defeated them near Malāzgerd (Manzikert) on Friday, 27 Ḏu’l-qaʿda 463/26 August 1071.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q6',
          text: 'After his success in the west, where Syria also came under his control, Alp Arslān prepared a major expedition for the conquest of Qarakhanid Transoxania.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '9' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q7',
          text: 'Shortly after Alp Arslān crossed the Āmū Daryā, he was mortally wounded by a captive castellan who had been brought before him; he lingered for three or four days, then died in Rabīʿ I, 465/November-December, 1072',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '9' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q8',
          text: 'The wound proved mortal, and Alp Arslan expired a few hours after he received it, on the 15th of December 1072.',
          lang: 'en',
          cite: {
            source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
            loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alp_Arslan'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q9',
          text: 'Culturally he provided the conditions in which Neẓām-al-molk could build his madrasas; the famous Neẓāmīya of Baghdad was finished during his reign.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q10',
          text: 'His abilities as a general and judge of men enabled him to hold together a large collection of potentially rebellious relatives, vassal rulers, and military governors; when recalcitrance did occur, he was inclined to forgive.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q11',
          text: 'He was largely responsible for establishing the conditions for the two decades of peace and stability that followed his death.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        }
      ]
    }
  ]
})
