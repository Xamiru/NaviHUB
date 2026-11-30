import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'ghazans-reforms',
  names: [
    { text: 'Ghazan’s reforms', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'reform',
  start: {
    alts: [
      {
        value: { d: '1295', approx: true },
        cites: [
          {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1304', approx: true },
        cites: [
          {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-blair-il-khanids-ii-architecture',
          loc: { section: 'IL-KHANIDS ii. Architecture', para: '12' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:ghazan',
      role: 'leader',
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '3' }
        }
      ]
    },
    {
      ref: 'person:rashid-al-din',
      role: 'organizer',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:jami-al-tawarikh', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'At the time of Ḡāzān’s accession to the throne, the Il-khanid kingdom was on the verge of bankruptcy: long-term mismanagement and rapacious taxation policies had led to the economic decline of the kingdom, which was exacerbated by Gayḵātū’s profligacy and the experiment with paper money (see ČĀV). Ḡāzān’s responded with wide-ranging reforms, which included increased control over greedy officials, a regular and realistic taxation schedule, payment of the army through the granting of eqṭāʿs, land registration, increased public order, and a less predatory attitude towards the peasantry.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In any event, the misrule of Gayḵatu seems to have plunged the kingdom as a whole into an economic crisis, perhaps exacerbating previous problems of over-taxation and the abandonment of agricultural land in certain areas.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '27' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'Among the significant information transmitted by Rašid al-Din is extensive evidence, including the original texts of orders from the Il-khans, regarding the widespread economic and administrative reforms that Ḡāzān saw fit to enact towards the end of his reign.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q4',
          text: 'Ḡāzān ordered a mosque and bath built in every town, with the revenue from the latter to be used to support the former',
          lang: 'en',
          cite: {
            source: 'iranica-blair-il-khanids-ii-architecture',
            loc: { section: 'IL-KHANIDS ii. Architecture', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-ii-architecture'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'The Mongols lowered taxes for artisans, encouraged agriculture, rebuilt and extended irrigation works, and improved the safety of the trade routes.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Invasions of the Mongols and Tamerlane', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/10.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1302' },
            cites: [
              {
                source: 'iranica-melville-jame-al-tawarik',
                loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '11' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Ḥamd-Allāh Mostawfi appears to link the commission with Ḡāzān’s calendar reform, initiating the Ḵāni era in 701/1302 and his desire to leave a good name in the world',
        lang: 'en',
        cite: {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '11' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/M4_Ilkhan_GhazanMahmudIbnArghun_dirhem_1_%288062723375%29.jpg/1280px-M4_Ilkhan_GhazanMahmudIbnArghun_dirhem_1_%288062723375%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:M4_Ilkhan_GhazanMahmudIbnArghun_dirhem_1_(8062723375).jpg',
    credit: { creator: 'Jean-Michel Moullec' },
    license: { id: 'cc-by', version: '2.0', url: 'https://creativecommons.org/licenses/by/2.0' }
  }
})
