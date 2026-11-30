import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'ilkhanid-succession-struggles-1282-1295',
  names: [
    { text: 'Ilkhanid succession struggles, 1282–1295', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'crisis',
  start: {
    alts: [
      {
        value: { d: '1282-04-01' },
        cites: [
          { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '7' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1295' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
          },
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '11' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 2,
  places: [
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '8' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:ahmad-tegudar',
      role: 'leader',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '8' }
        }
      ]
    },
    {
      ref: 'person:arghun-khan',
      role: 'leader',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
        }
      ]
    },
    {
      name: 'Gayḵatu',
      role: 'leader',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
        }
      ]
    },
    {
      name: 'Baidu',
      role: 'leader',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
        }
      ]
    },
    {
      name: 'Ghazan',
      role: 'participant',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
        }
      ],
      ref: 'person:ghazan'
    }
  ],
  related: [
    { ref: 'event:battle-of-herat-1270', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Abaqa was succeeded by his brother Tegüder, who had converted to Islam as a youth, taking the name Aḥmad.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q2',
          text: 'The years after Arḡun’s death were characterized by political and economic confusion.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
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
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Abaqa died at Hamadān on Ḏu’l-ḥeǰǰa 680/1 April 1282 in a state of delirium tremens induced by a bout of heavy drinking, to which, like the majority of Mongol rulers, he was prone; Šams-al-dīn Jovaynī was subsequently accused of poisoning him.',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '7' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'Aḥmad’s brief reign is dominated by his steadily worsening relations with Arḡūn, who had been persuaded to stand down in his uncle’s favor but who resented the fact that the enthronement had taken place in his absence and in addition suspected Aḥmad’s protégés, the brothers Jovaynī, of having poisoned his father.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-ahmad-takudar',
            loc: { section: 'AḤMAD TAKŪDĀR', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ahmad-takudar'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'With the accession of Ḡāzān (r. 1295-1304), the Il-khanate enters a new and dynamic era.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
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
            value: { d: '1282' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '8' }
              },
              {
                source: 'iranica-jackson-ahmad-takudar',
                loc: { section: 'AḤMAD TAKŪDĀR', para: '1' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'Upon the death of his elder brother, the il-khan Abāqā, in Ḏu’l-ḥeǰǰa, 680/April, 1282, Aḥmad came from Kurdistan for the funeral obsequies at Jaḡātū.',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-ahmad-takudar',
          loc: { section: 'AḤMAD TAKŪDĀR', para: '1' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/ahmad-takudar'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1284-08-10' },
            cites: [
              {
                source: 'iranica-jackson-ahmad-takudar',
                loc: { section: 'AḤMAD TAKŪDĀR', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Aḥmad was handed over to Qonḡūrtāi’s family and executed in the same manner as his former victim, by having his back broken to avoid the shedding of royal blood, on 26 Jomādā I 683/10 August 1284.',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-ahmad-takudar',
          loc: { section: 'AḤMAD TAKŪDĀR', para: '3' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/ahmad-takudar'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1291' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Gayḵatu, a brother of Arḡun, beat out Ḡāzān, who was preoccupied with Nowruz’s rebellion, to the throne.',
        lang: 'en',
        cite: {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1294' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Perhaps the most notable, or rather infamous, development of this reign was the introduction of paper money (chʿao) in the markets of Tabriz in 1294 by the vizier Ṣadr-al-Din Zanjāni.',
        lang: 'en',
        cite: {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1295' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'Gayḵatu’s unhappy reign was brought to an end by Baidu, a nephew of Abaqa, who took the throne in the early spring of 1295.',
        lang: 'en',
        cite: {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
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
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/The_war_of_two_Il-Khanid_rulers%2C_Arghun_Khan_vs._Sultan_Ahmad%2C_from_the_manuscript_of_Safvat_al-Safa_%28The_Quintessence_of_Purity%29%2C_Shiraz%2C_Iran%2C_dated_September_1582.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:The_war_of_two_Il-Khanid_rulers,_Arghun_Khan_vs._Sultan_Ahmad,_from_the_manuscript_of_Safvat_al-Safa_(The_Quintessence_of_Purity),_Shiraz,_Iran,_dated_September_1582.jpg',
    credit: { institution: 'Aga Khan Museum' },
    license: { id: 'public-domain' }
  }
})
