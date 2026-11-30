import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'ghurid-conquest-of-northern-india',
  names: [
    { text: 'Ghurid conquest of northern India', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1175' },
        cites: [
          { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1206-03-15' },
        cites: [
          {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:delhi',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        }
      ]
    },
    {
      ref: 'place:lahore',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        }
      ]
    },
    {
      ref: 'place:ghazni',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '6' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ghurid-dynasty',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
      ]
    },
    {
      ref: 'polity:delhi-sultanate',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:ghaznavid-empire',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'ghurids',
      name: 'The Ghurids',
      polity: 'polity:ghurid-dynasty',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
      ]
    },
    {
      key: 'ghaznavids-of-lahore',
      name: 'The last Ghaznavids',
      polity: 'polity:ghaznavid-empire',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:muizz-al-din-muhammad-of-ghur',
      role: 'leader',
      side: 'ghurids',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
      ]
    },
    {
      ref: 'person:ghiyath-al-din-muhammad',
      role: 'leader',
      side: 'ghurids',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        }
      ]
    },
    {
      ref: 'person:qutb-al-din-aibak',
      role: 'commander',
      side: 'ghurids',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
      ]
    },
    {
      name: 'Eḵtīār-al-Dīn Moḥammad Ḵaljī',
      role: 'commander',
      side: 'ghurids',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:sack-of-ghazni-1150',
      rel: 'preceded-by',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        }
      ]
    },
    {
      ref: 'event:delhi-sultanate-and-the-mongol-raids',
      rel: 'related',
      cites: [
        {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '5' }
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
          text: 'In 582/1186 the Ghurid ruler Ḡīāṯ-al-Dīn Moḥammad (558-99/1163-1203) occupied Lahore, where he established a condominium with his younger brother Moʿezz-al-Dīn Moḥammad, to whom he delegated the eastern and southern possessions of the dynasty. Thenceforth Moʿezz-al-Dīn was responsible for the extensive conquests in Hindustan.',
          lang: 'en',
          cite: {
            source: 'iranica-hambly-delhi-sultanate-i',
            loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/delhi-sultanate/delhi-sultanate-i-political-and-cultural-history/'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'After Ḡazna had been finally taken from the Turks who had occupied it after the last Ghaznavids (579/1183-84), another branch was established there under Moʿezz-al-Dīn or Šehāb-al–Dīn Moḥammad b. Bahāʾ-al-Dīn Sām, and this branch used Ḡazna as a launching-pad for expansion into northern India.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'The Turkish ḡolāms of the Ghurids who laid the foundations of Muslim rule in India were no barbarian conquerors; rather, despite their origins in Central Asia, they were effective agents and purveyors of Persian civilization on the subcontinent.',
          lang: 'en',
          cite: {
            source: 'iranica-hambly-delhi-sultanate-i',
            loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/delhi-sultanate/delhi-sultanate-i-political-and-cultural-history/'
          }
        },
        {
          id: 'q4',
          text: 'Eventually Aybak emerged more or less supreme, though he had had to come to terms with Qobāča and probably, contrary to tradition, never assumed the title “sultan.”',
          lang: 'en',
          cite: {
            source: 'iranica-hambly-delhi-sultanate-i',
            loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/delhi-sultanate/delhi-sultanate-i-political-and-cultural-history/'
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
            value: { d: '1192' },
            cites: [
              {
                source: 'iranica-hambly-delhi-sultanate-i',
                loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
              },
              {
                source: 'iranica-zaidi-aybak-qotb-al-din',
                loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '1' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'Delhi was captured in 588-89/1192, Ajmer in 589/1193, and Qannauj in 595/1198; Ghurid suzerainty thus extended in a great arc from Mount Abū in Rajasthan through Gwalior to Bundelkhand.',
        lang: 'en',
        cite: {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/delhi-sultanate/delhi-sultanate-i-political-and-cultural-history/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1202' },
            cites: [
              {
                source: 'iranica-hambly-delhi-sultanate-i',
                loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Farther east Baḵtīār Ḵaljī proceeded into Bihar and Bengal in 599-601/1202-04, capturing the cities of Nadia and Lakhnawti',
        lang: 'en',
        cite: {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/delhi-sultanate/delhi-sultanate-i-political-and-cultural-history/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1206' },
            cites: [
              {
                source: 'iranica-hambly-delhi-sultanate-i',
                loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Following the assassination of Moʿezz-al-Dīn in 599/1206 his territories were partitioned among his principal amirs: Tāj-al-Dīn Yildiz in Ḡazna; Nāṣer-al-Dīn Qobāča in Multan, Uch, and Bhakkar; and Qoṭb-al-Dīn Aybak in Lahore, Ajmer, and Delhi, the last city being held by his lieutenant Šams-al-Dīn Iltutmiš.',
        lang: 'en',
        cite: {
          source: 'iranica-hambly-delhi-sultanate-i',
          loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/delhi-sultanate/delhi-sultanate-i-political-and-cultural-history/'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Qutub_Minar_or_Qutb_Minar_or_Qutab_Minar_1.jpg/1280px-Qutub_Minar_or_Qutb_Minar_or_Qutab_Minar_1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Qutub_Minar_or_Qutb_Minar_or_Qutab_Minar_1.jpg',
    credit: { creator: 'Virusism' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
