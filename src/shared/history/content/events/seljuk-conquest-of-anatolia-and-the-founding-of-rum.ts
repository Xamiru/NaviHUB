import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'seljuk-conquest-of-anatolia-and-the-founding-of-rum',
  names: [
    {
      text: 'Seljuk conquest of Anatolia and the founding of Rum',
      lang: 'en',
      role: 'primary'
    }
  ],
  researched: '2026-11-21',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1074' },
        cites: [
          {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1097' },
        cites: [
          {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:konya',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '8' }
        }
      ]
    },
    {
      ref: 'place:nicaea',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:sultanate-of-rum',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '2' }
        }
      ]
    },
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '2' }
        }
      ]
    },
    {
      ref: 'polity:byzantine-empire',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'Solaymān b. Qotlomoš',
      role: 'leader',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '2' }
        }
      ]
    },
    {
      name: 'Qelej Arslān I',
      role: 'leader',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '4' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-manzikert',
      rel: 'caused-by',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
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
          text: 'The Saljuqs of Rum were descended from the Great Saljuqs who ruled Iraq, Iran and Central Asia.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        },
        {
          id: 'q2',
          text: 'The history of the Saljuqs of Rum can be considered as falling into three main phases: the first, lasting until the late 12th century, is the ill-documented formative period of the sultanate, when it rose to be the leading Muslim state in Anatolia; the second, stretching from the late 12th century to 1237, was the sultanate’s heyday, when it became one of the richest and most powerful states in the Middle East; and the final phase, lasting until the early 14th century, saw Anatolia reduced to a province of the Il-khanids of Iran while the Saljuq sultans remained in office as figureheads under Mongol rule.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Qotlomoš b. Arslān Esrāʿil b. Saljuq, a cousin of Ṭoḡrel Beg (d. 1063) and Čaḡri Beg (d. 1060), had unsuccessfully challenged Alp Arslān (r. 1063-72) for the Great Saljuq sultanate on the death of Ṭoḡril Beg.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        },
        {
          id: 'q4',
          text: 'His son Solaymān (or Solaymānšāh) b. Qotlomoš is traditionally considered the founder of the Saljuq sultanate in Anatolia.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        },
        {
          id: 'q5',
          text: 'Although captured by Malekšāh’s forces, Solaymān somehow managed to escape to Anatolia, basing himself at Nicaea (İznik) in the far west.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        },
        {
          id: 'q6',
          text: 'Although Byzantine officials remained in post, even in eastern Anatolia, for some years to come, Turks ranged freely over most of the plateau, as far west as the Sea of Marmara.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'The strongest of these states to emerge was the Seljuk sultanate of Rum ("Rome," i.e., Byzantine Empire), which had its capital at Konya (Iconium).',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q8',
          text: 'The death of Qelej Arslān I ended the ambitions of the Saluqs of Rum in the east for the moment as they were reduced to being but one among many Turkish principalities in Anatolia.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        },
        {
          id: 'q9',
          text: 'After the fall of Nicaea, the Saljuqs of Rum were never to regain their territories in western Anatolia, which remained under Byzantine control until the rise of the Ottomans in the early 14th century.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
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
            value: { d: '1081' },
            cites: [
              {
                source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
                loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Turkish expansion in the west was halted by the rise of a new Byzantine emperor, Alexius Comnenus (r. 1081-1118), who made a treaty with Solaymān setting the border between Byzantium and the Turks at the river Drakon (now Kırkgeçit) which was intended to keep Bithynia and the Bosphoros free of Turks (Anna Comnena, III.11, VI.9).',
        lang: 'en',
        cite: {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1084' },
            cites: [
              {
                source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
                loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Solaymān’s next major appearance in the historical record was in 1084 when he captured eastern Cilicia and attacked Antioch.',
        lang: 'en',
        cite: {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1097' },
            cites: [
              {
                source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
                loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'The seizure of Nicaea by the Byzantines with Crusader help in 1097 was followed by the crushing defeat of Qelej Arslān by the Crusaders at Dorylaeum (Eskişehir) later in the same year.',
        lang: 'en',
        cite: {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '4' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Konya_Karatay_Ceramics_Museum_2311.jpg/1280px-Konya_Karatay_Ceramics_Museum_2311.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Konya_Karatay_Ceramics_Museum_2311.jpg',
    credit: { creator: 'Dosseman' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
