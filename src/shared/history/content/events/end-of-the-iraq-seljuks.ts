import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'end-of-the-iraq-seljuks',
  names: [
    { text: 'End of the Iraq Seljuks', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'dissolution',
  start: {
    alts: [
      {
        value: { d: '1194' },
        cites: [
          {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
          },
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:hamadan',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '4' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
        }
      ]
    },
    {
      ref: 'polity:eldiguzid-atabegs',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
        }
      ]
    },
    {
      ref: 'polity:abbasid-caliphate',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '10' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'Ṭoḡrel',
      role: 'victim',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
        }
      ]
    },
    {
      ref: 'person:tekish',
      role: 'commander',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
        }
      ]
    },
    {
      name: 'Qotloḡ Īnānǰ',
      role: 'leader',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:reign-of-sanjar',
      rel: 'preceded-by',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
        }
      ]
    },
    {
      ref: 'event:rise-of-the-khwarazmshahs',
      rel: 'caused-by',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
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
          text: 'Malekšāh’s son Sanjar lost Khorasan in his turn to a fresh wave of the Ḡozz tribes, who overwhelmed the province from the north, limiting the Saljuqid domain to western Persia and Iraq. The governors of Chorasmia, who were traditionally called Ḵʷārazmšāh, took advantage of the situation to exercise independent rule, and soon, following higher ambitions, they advanced towards central Persia, defeating their opponents and doing away with the Saljuqid power in Iran.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        },
        {
          id: 'q2',
          text: 'Abū Bakr set out immediately on Qezel Arslān’s death and took control of the home territories in the northwest, while Qotloḡ Īnānǰ fought with Ṭoḡrel over Jebāl. Defeated by the sultan, he and his brother Amīr-e Amīrān challenged Abū Bakr and were defeated in 589/1193. Qotloḡ Īnānǰ fled back to Jebāl, there to finally ensure the end of Ṭoḡrel by calling in the Ḵᵛārazmšāh ʿAlāʾ-al-dīn Tekeš, whose troops killed the sultan during their second incursion in 591/1194.',
          lang: 'en',
          cite: {
            source: 'iranica-luther-atabakan-e-azarbayjan',
            loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Sanjar subsequently appointed other sons of Muḥammad as sultans of Iraq, and all of the Saljuq sultans in the west, frequently with the encouragement of the caliph Mostaršed, kept up their armed rivalry with one another throughout the early 1130s.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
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
            value: { d: '1190' },
            cites: [
              {
                source: 'iranica-luther-atabakan-e-azarbayjan',
                loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '8' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q4',
        text: 'When Moḥammad b. Īldegoz died, the mamluks split into factions, some supporting his brother Qezel Arslān, others supporting Moḥammad’s widow, Īnānǰ Ḵātūn’s efforts on behalf of her two sons. Sultan Ṭoḡrel fled and resisted the new atābak until he was captured in 586/1190.',
        lang: 'en',
        cite: {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '8' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/atabakan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1194' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'The weak epigones in the western Islamic land were the creatures of their atābaks and amirs (Ḥosayni, p. 195) until their dynasties were extinguished in 590/1194.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Tekesh_Mausoleum.JPG/1280px-Tekesh_Mausoleum.JPG',
    page: 'https://commons.wikimedia.org/wiki/File:Tekesh_Mausoleum.JPG',
    credit: { creator: 'Tim Williams' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  }
})
