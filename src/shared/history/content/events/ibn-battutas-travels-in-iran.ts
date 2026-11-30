import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'ibn-battutas-travels-in-iran',
  names: [
    { text: 'Ibn Battuta’s travels in Iran', lang: 'en', role: 'primary' },
    {
      text: 'Reḥla',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'expedition',
  start: {
    alts: [
      {
        value: { d: '1326' },
        cites: [
          {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '4' }
          },
          {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1347' },
        cites: [
          {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '9' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 3,
  places: [
    {
      ref: 'place:shiraz',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
        }
      ]
    },
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:golden-horde',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '7' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:ibn-battuta',
      role: 'witness',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
        }
      ]
    },
    {
      ref: 'person:abu-said-bahadur-khan',
      role: 'participant',
      cites: [
        {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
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
          text: 'Ebn Baṭṭūṭa visited Iranian lands four times: a tour of southern and western Persia that included the Shiʿite shrine sites of Iraq in 726-27/1326-27; a journey from Hormoz to Sīrāf in 732/1332; a journey through Ḵᵛārazm, Transoxiana, Khorasan, and Afghanistan on his way from Anatolia and the lands of the Golden Horde to India in 733/1333; and a journey through southern Persia on his way home to Morocco in 748/1347.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'At the command of the local ruler, Ebn Baṭṭūṭa dictated an account of his journeys to the scholar Ebn Jozayy.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'Ebn Baṭṭūṭa describes an excursion into western Khorasan, but gives few personal details and the trip is chronologically difficult',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        },
        {
          id: 'q4',
          text: 'He traveled partway from Baghdad to Tabrīz with the camp (maḥalla) of the Il-khan Abū Saʿīd, whom he calls “the most beautiful of God’s creatures in features”; he is the only authority to state that the Il-khan was poisoned by his queen Baḡdād Ḵātūn, jealous of a younger rival',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        },
        {
          id: 'q5',
          text: 'In Tabrīz he was impressed by the bāzār but scandalized by the behavior of the Turkish noblewomen shopping in the jewelry market',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The Reḥla is obviously not a completely reliable record of his travels.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        },
        {
          id: 'q7',
          text: 'Some sections of the Reḥla—those on East Africa, Anatolia, south India, the Maldives, and Mali—are important because there are few other sources, but for Iranian lands it is of little value.',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
          }
        },
        {
          id: 'q8',
          text: 'Ebn Ḵaldūn refers to the scepticism with which his stories were heard at court',
          lang: 'en',
          cite: {
            source: 'iranica-beckingham-ebn-battuta',
            loc: { section: 'EBN BAṬṬŪṬA', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ebn-battuta'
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
            value: { d: '1326' },
            cites: [
              {
                source: 'iranica-beckingham-ebn-battuta',
                loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Leaving Mecca with the Iraq caravan after the pilgrimage of 726/1326, Ebn Baṭṭūṭa visited Najaf',
        lang: 'en',
        cite: {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '5' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/ebn-battuta'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1332' },
            cites: [
              {
                source: 'iranica-beckingham-ebn-battuta',
                loc: { section: 'EBN BAṬṬŪṬA', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Second visit. Hormoz to Sīrāf, 732/1332. Returning from Africa and southern Arabia five years later, Ebn Baṭṭūṭa called at Hormoz Island, at that time a thriving port for the India trade, where he visited the nearby shrine of Ḵeżr and gave an account of Sultan Qoṭb-al-Dīn Tahamtan',
        lang: 'en',
        cite: {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '6' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/ebn-battuta'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1333' },
            cites: [
              {
                source: 'iranica-beckingham-ebn-battuta',
                loc: { section: 'EBN BAṬṬŪṬA', para: '7' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Third visit. Ḵᵛārazm, Transoxiana, Khorasan, and Afghanistan, 733/1333. After extensive travels in Anatolia, Ebn Baṭṭūṭa sailed to the Crimea and entered the territories of the Golden Horde, visiting the camp of Sultan Moḥammad Uzbek Khan on the way to the capital, Sarā, north of Astrakhan',
        lang: 'en',
        cite: {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '7' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/ebn-battuta'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1347' },
            cites: [
              {
                source: 'iranica-beckingham-ebn-battuta',
                loc: { section: 'EBN BAṬṬŪṬA', para: '9' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'Fourth visit. Through southern Persia, 748/1347. Returning from alleged travels in China and Southeast Asia fourteen years later, Ebn Baṭṭūṭa came by sea to the Persian Gulf, retracing his former path from Hormoz to Ḵonj and whence to Shiraz, Isfahan, and Šūštar',
        lang: 'en',
        cite: {
          source: 'iranica-beckingham-ebn-battuta',
          loc: { section: 'EBN BAṬṬŪṬA', para: '9' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/ebn-battuta'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/58/Ibn_Battuta_1349-1354.png',
    page: 'https://commons.wikimedia.org/wiki/File:Ibn_Battuta_1349-1354.png',
    credit: { creator: 'Wikipedia users' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  }
})
