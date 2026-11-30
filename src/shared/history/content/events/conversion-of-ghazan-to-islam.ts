import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'conversion-of-ghazan-to-islam',
  names: [
    { text: 'Conversion of Ghazan to Islam', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'religious',
  start: {
    alts: [
      {
        value: { d: '1295-06-17' },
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
  prominence: 1,
  places: [
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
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
      role: 'participant',
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
        }
      ]
    },
    {
      name: 'Nowrūz',
      role: 'organizer',
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:ilkhanid-succession-struggles-1282-1295', rel: 'preceded-by' },
    { ref: 'event:ghazans-reforms', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'It was during the struggle against Bāydū that Ḡāzān converted to Islam at the instigation of Nowrūz and assumed the name Maḥmūd.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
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
          text: 'Tegüder, Ḡāzān, and Öljeytü all went through Christian and Buddhist phases as children.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '29' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'Upon their arrival in the Middle East, the Mongols disestablished Islam as the state religion, a matter of some concern for subject Muslims.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '29' }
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
          id: 'q5',
          text: 'Ḡāzān soon triumphed over Bāydū whom he had executed.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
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
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'In spite of his conversion to Islam, Ḡāzān remained loyal to different aspects of Mongol tradition, most notably the yāsā, or law code attributed to Čengīz Khan.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        },
        {
          id: 'q7',
          text: 'Once firmly on the throne, Ḡāzān launched a campaign against the non-Muslims in his kingdom.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        },
        {
          id: 'q8',
          text: 'Eventually, however, Ḡāzān returned to a more tolerant attitude reminiscent of his forbearers, and relaxed pressure on Christians and Jews',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        },
        {
          id: 'q9',
          text: 'Ḡāzān’s conversion to Islam and his adoption of the title pādšāh-e Eslām did not affect his policy toward the traditional enemies of the Il-khans, namely the Mamluks of Egypt and Syria.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        },
        {
          id: 'q10',
          text: 'In any event, throughout his reign, Ḡāzān was strict in his observance of Muslim rites, and was also a patron of Muslim institutions, such as madrasas, mosques, and other pious endowments, particularly in and around Tabrīz',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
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
            value: { d: '1295-06-17' },
            cites: [
              {
                source: 'iranica-amitai-gazan-khan',
                loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'The conversion occurred on 2 Šaʿbān 694/17 June 1295, and led to the widespread adoption of Islam among those Mongols who had not yet converted',
        lang: 'en',
        cite: {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/gazan-khan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1297' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '12' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'In 1297, Ḡāzān also executed Nowruz, the strongman of the regime, who was suspected of secret contacts with the Mamluk enemies.',
        lang: 'en',
        cite: {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '12' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Ghazan_Mohammad_dinar.jpg/1280px-Ghazan_Mohammad_dinar.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Ghazan_Mohammad_dinar.jpg',
    credit: { institution: 'NumisBids' },
    license: { id: 'cc0' }
  }
})
