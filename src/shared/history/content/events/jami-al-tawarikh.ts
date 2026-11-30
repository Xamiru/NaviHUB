import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'jami-al-tawarikh',
  names: [
    { text: 'Jami al-tawarikh', lang: 'en', role: 'primary' },
    {
      text: 'The Compendium of chronicles',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
        }
      ]
    },
    {
      text: 'Jāmeʿ al-tawāriḵ',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'cultural',
  start: {
    alts: [
      {
        value: { d: '1300' },
        cites: [
          {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1310' },
        cites: [
          {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena', 'russia-central-asia'],
  prominence: 2,
  places: [
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '21' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:rashid-al-din',
      role: 'organizer',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
        }
      ]
    },
    {
      ref: 'person:ghazan',
      role: 'leader',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '11' }
        }
      ]
    },
    {
      ref: 'person:oljeitu',
      role: 'leader',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '15' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:ghazans-reforms', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'JĀMEʿ AL-TAWĀRIḴ (The Compendium of chronicles), the historical work composed in the period 1300-10 by Ḵᵛāja Rašid-al-Din Fażl-Allāh Ṭabib Hamadāni, vizier to the Mongol Il-khans Ḡāzān (r. 1295-1304) and Öljeitü (Uljāytu; r. 1304-16), in response to commissions by both rulers.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q2',
          text: 'As its title suggests, the work is a compilation of materials not only on Islamic and Persian history, but also on the Mongols and other peoples with whom they came into contact: Turks, Franks, Jews, Chinese, and Indians, which has caused it to be called the “first world history”',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Ḡāzān’s stated aim was to preserve the Mongols’ identity and knowledge of their past, but also to make it more widely known.',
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
        },
        {
          id: 'q4',
          text: 'One reason for preserving this memory was certainly highly practical, and explains the strong emphasis not only on the tribal origins and genealogies of the leading Mongol families but also especially on the genealogy of the ruling dynasty.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q5',
          text: 'Jāmeʿ al-tawāriḵ is divided into two volumes of unequal length',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q6',
          text: 'Ḡāzān Khan’s history, as the first part of the Jāmeʿ al-tawāriḵ is called, was not completed before Ḡāzān’s death in 1304.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '15' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q7',
          text: 'His brother and successor Öljeitü ordered it to be finished in two further volumes: one including an account of his reign, to be compiled as it progressed, a general history of the (Muslim) world, and an account of the peoples with whom the Mongols came into contact; the other was to be a geography describing the different climes of the world and the routes linking them.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '15' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q8',
          text: 'Rašid-al-Din made elaborate provisions for the preservation and transmission of his work.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '21' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q10',
          text: 'Jāmeʿ al-tawāriḵ presents a vast amount of data on East Asia and gave the Muslim world a quantum leap in their knowledge of the region and the wider world about them',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '24' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q11',
          text: 'Although most scholarly attention has focused on volume one, which is a fundamental source for the history of the rise and establishment of the Mongol Empire, from a historiographical point of view, the second volume is far more significant as the first attempt to write a universal history: an achievement not aspired to again in subsequent centuries',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q12',
          text: 'Later historians recognized that Rašid-al-Din stood apart from other Muslim universal historians, in style if not in intention',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '23' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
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
            value: { d: '1309-08-09' },
            cites: [
              {
                source: 'iranica-melville-jame-al-tawarik',
                loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '21' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q13',
        text: 'In an addendum to the endowment deed (waqfiya) for the quarter he established in Tabriz, the Rabʿ-e Rašidi, dated 1 Rabiʿ I, 709/9 August 1309, he stipulates that two copies of the Jāmeʿ al-tawāriḵ were to be made every year in the ketāb-ḵāna, one in Arabic and one in Persian, and distributed throughout the cities of the Arab world and Iran.',
        lang: 'en',
        cite: {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '21' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1314' },
            cites: [
              {
                source: 'iranica-melville-jame-al-tawarik',
                loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '22' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q14',
        text: 'The earliest surviving copy is part of an Arabic version, to be dated 714/1314, now preserved in Edin-burgh University Library and the Khalili Collection, and must thus have been one of the first to be produced according to the stipulations of the author’s endowment instructions.',
        lang: 'en',
        cite: {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '22' }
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
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Muhammad_lifts_the_Black_Stone_-_from_Jami_al-Tawarikh.jpg/1280px-Muhammad_lifts_the_Black_Stone_-_from_Jami_al-Tawarikh.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Muhammad_lifts_the_Black_Stone_-_from_Jami_al-Tawarikh.jpg',
    credit: { institution: 'Manuscripts of the Islamicate World and South Asia' },
    license: { id: 'public-domain' }
  }
})
