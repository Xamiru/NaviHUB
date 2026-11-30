import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'founding-of-the-nizamiyya-madrasas',
  names: [
    { text: 'Founding of the Nizamiyya madrasas', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'founding',
  start: {
    alts: [
      {
        value: { d: '1066' },
        cites: [
          {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '18' }
          }
        ]
      }
    ]
  },
  regions: ['mena', 'iran'],
  prominence: 2,
  places: [
    {
      ref: 'place:baghdad',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '18' }
        }
      ]
    },
    {
      ref: 'place:nishapur',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '18' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '18' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:nizam-al-mulk',
      role: 'organizer',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '18' }
        }
      ]
    },
    {
      name: 'Abu Esḥāq al-Širāzi',
      role: 'participant',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '21' }
        }
      ]
    }
  ],
  related: [
    { ref: 'period:reign-of-malik-shah-i', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Known as Neẓāmiyas, the madrasas were established throughout the empire, the most famous one in Baghdad in 1066.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'While Neẓām-al-Molk built his madrasas to propagate Šāfeʿi teachings exclusively, he allowed others to finance mosques and madrasas devoted to other schools',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '20' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        },
        {
          id: 'q3',
          text: 'Some sources and modern studies have erroneously credited the vizier as the progenitor of madrasas.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'In tangible terms, the Neẓāmiyas were the least consequential instrument of Neẓām-al-Molk’s policies, though clearly the most visible embodiment of his greatness.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        },
        {
          id: 'q5',
          text: 'Financed by private endowment, they could only function and flourish in times of peace and political stability—scarce commodities in the 12th and 13th centuries.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        },
        {
          id: 'q6',
          text: 'Medieval sources announce the establishment of the madrasas with great fanfare but say little about their subsequent fate.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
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
            value: { d: '1077' },
            cites: [
              {
                source: 'iranica-yavari-nezam-al-molk',
                loc: { section: 'NEẒĀM-AL-MOLK', para: '21' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'News had reached the great vizier that the strong Hanbali community in Baghdad had taken offense at the teachings of Širāzi and riots had ensued.',
        lang: 'en',
        cite: {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '21' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1092' },
            cites: [
              {
                source: 'iranica-yavari-nezam-al-molk',
                loc: { section: 'NEẒĀM-AL-MOLK', para: '19' }
              },
              {
                source: 'iranica-yavari-nezam-al-molk',
                loc: { section: 'NEẒĀM-AL-MOLK', para: '20' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'In every way that mattered, the fate of the Neẓāmiyas was sealed with the death of their benefactor.',
        lang: 'en',
        cite: {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '19' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Seljuk_Sultan_Malik_Shah_at_his_court_J%C4%81mi%CA%BF_al-Taw%C4%81rikh%2C_Tabriz%2C_1317._Topkap%C4%B1_Saray%C4%B1_Library_%28Hazine_1654%29_Malik_Shah_portrait.jpg/1280px-Seljuk_Sultan_Malik_Shah_at_his_court_J%C4%81mi%CA%BF_al-Taw%C4%81rikh%2C_Tabriz%2C_1317._Topkap%C4%B1_Saray%C4%B1_Library_%28Hazine_1654%29_Malik_Shah_portrait.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Seljuk_Sultan_Malik_Shah_at_his_court_J%C4%81mi%CA%BF_al-Taw%C4%81rikh,_Tabriz,_1317._Topkap%C4%B1_Saray%C4%B1_Library_(Hazine_1654)_Malik_Shah_portrait.jpg',
    credit: { institution: 'Topkapı Palace Museum' },
    license: { id: 'public-domain' }
  }
})
