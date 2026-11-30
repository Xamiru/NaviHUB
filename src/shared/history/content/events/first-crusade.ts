import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'first-crusade',
  names: [
    { text: 'First Crusade', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1095' },
        cites: [
          { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1099-07-15' },
        cites: [
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '14' } }
        ]
      }
    ]
  },
  regions: ['mena', 'europe'],
  prominence: 1,
  places: [
    {
      ref: 'place:jerusalem',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-jerusalem',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    },
    {
      ref: 'polity:byzantine-empire',
      cites: [
        { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } }
      ]
    },
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } }
      ]
    },
    {
      ref: 'polity:fatimid-caliphate',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    }
  ],
  sides: [
    {
      key: 'crusaders',
      name: 'Crusaders from western Europe',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    },
    {
      key: 'seljuks',
      name: 'Seljuk-held Anatolia and Syria',
      polity: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } }
      ]
    },
    {
      key: 'fatimids',
      name: 'Fatimid Egypt and Palestine',
      polity: 'polity:fatimid-caliphate',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    },
    {
      key: 'byzantines',
      name: 'The Byzantine emperor and his empire',
      polity: 'polity:byzantine-empire',
      cites: [
        { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:urban-ii',
      role: 'organizer',
      side: 'crusaders',
      cites: [
        { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } }
      ]
    },
    {
      name: 'Godfrey of Bouillon',
      role: 'commander',
      side: 'crusaders',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '15' } }
      ]
    },
    {
      name: 'Bohemund',
      role: 'commander',
      side: 'crusaders',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '14' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-manzikert',
      rel: 'caused-by',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '11' }
        }
      ]
    },
    {
      ref: 'event:battle-of-hattin-and-the-fall-of-jerusalem',
      rel: 'led-to',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The success of the Seljuk Turks stimulated a response from Latin Europe in the form of the First Crusade.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '11' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q2',
          text: 'The term “crusade” refers to a series of Christian holy wars fought in the Middle Ages against the Muslims in Syria and Palestine and subsequently elsewhere in the Near East and, by extension, to wars against other enemies, both within and outside Christendom, that were put on the same spiritual footing by the popes.',
          lang: 'en',
          cite: { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/crusades'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'In 1071 Alp Arslan routed the Byzantine army at Manzikert near Lake Van, opening all of Anatolia to conquest by the Turks.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q4',
          text: 'In 1071 the Seljuks captured Jerusalem.',
          lang: 'en',
          cite: { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/israel/6.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q5',
          text: 'A counteroffensive launched in 1097 by the Byzantine emperor with the aid of the crusaders dealt the Seljuks a decisive defeat.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '11' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The early successes of the First Crusade, which led to the establishment of a Frankish presence along the Syrian littoral, resulted above all from the profound disunity of the Islamic world at a time when jehād (religious war) had largely lost its meaning.',
          lang: 'en',
          cite: { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/crusades'
          }
        },
        {
          id: 'q7',
          text: 'The politically fragmented area was an easy conquest for the Europeans.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        },
        {
          id: 'q8',
          text: 'The first Muslim threat to European entrenchment came not from within Greater Syria but from Zangi, the amir of Mosul (in modern Iraq).',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1097-06-18' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '13' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'By the beginning of May 1097 the crusaders were crossing the Bosporus, and entering the dominions of Kilij Arslan. Their first operation was the siege of Nicaea, defended by a Seljuk garrison, but eventually captured, with the aid of Alexius, after a month’s siege (June 18).',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '13' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1097-07-01' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '13' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'After the capture of Nicaea, the field-army of Kilij Arslan had to be met. In a long and obstinate encounter, it was defeated at Dorylaeum (July 1); and the crusaders marched unmolested in a south-easterly direction to Heraclea.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '13' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1097-10-21' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '13' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'At the end of October the crusaders came into position before Antioch, which was held by Yagi-sian, and began the siege of the city, which lasted from October 21, 1097, to June 3, 1098.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '13' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1099' },
            cites: [
              {
                source: 'loc-israel-country-study-1988',
                loc: { section: 'PALESTINE', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'The Fatimids recaptured the city in 1098, only to deliver it a year later to a new enemy, the Crusaders of Western Europe.',
        lang: 'en',
        cite: { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
        provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/israel/6.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1099-07-15' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '14' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q13',
        text: 'Bohemund remained in Antioch: the other leaders pressed forward, and following the coast route, arrived before Jerusalem in the beginning of June. After a little more than a month’s siege, the city was finally captured (July 15).',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '14' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Taking_of_Jerusalem_by_the_Crusaders%2C_15th_July_1099.jpg/1280px-Taking_of_Jerusalem_by_the_Crusaders%2C_15th_July_1099.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Taking_of_Jerusalem_by_the_Crusaders,_15th_July_1099.jpg',
    credit: { creator: 'Émile Signol' },
    license: { id: 'public-domain' }
  }
})
