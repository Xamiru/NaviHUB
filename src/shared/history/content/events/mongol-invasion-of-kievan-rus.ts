import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'mongol-invasion-of-kievan-rus',
  names: [
    { text: 'Mongol Invasion of Kievan Rus\'', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1237' },
        cites: [
          { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } },
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '2' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1240-12-06' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'europe'],
  prominence: 1,
  places: [
    {
      ref: 'place:kyiv',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '3' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kievan-rus',
      cites: [
        { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } }
      ]
    },
    {
      ref: 'polity:golden-horde',
      cites: [
        { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '2' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'mongols',
      name: 'Mongols',
      polity: 'polity:mongol-empire',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '2' }
        }
      ]
    },
    {
      key: 'rus',
      name: 'Principalities of Kievan Rus\'',
      polity: 'polity:kievan-rus',
      cites: [
        { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:batu-khan',
      role: 'commander',
      side: 'mongols',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '2' }
        }
      ]
    },
    {
      name: 'Subetei',
      role: 'commander',
      side: 'mongols',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '2' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battles-of-legnica-and-mohi',
      rel: 'led-to',
      cites: [
        { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } }
      ]
    },
    {
      ref: 'event:mongol-conquest-of-the-jin',
      rel: 'related',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '2' }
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
          text: 'As it was undergoing fragmentation, Kievan Rus\' faced its greatest threat from invading Mongols.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q2',
          text: 'In 1240 the Mongols sacked the city of Kiev and then moved west into Poland and Hungary.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Kievan Rus\' was not able to maintain its position as a powerful and prosperous state, in part because of the amalgamation of disparate lands under the control of a ruling clan.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '14' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q4',
          text: 'In 1223 an army from Kievan Rus\', together with a force of Turkic Polovtsians, faced a Mongol raiding party at the Kalka River. The Kievan alliance was defeated soundly.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q5',
          text: 'The kuriltai of 1235 authorized at least two more major offensive operations: one against Tibet, the other in Eastern Europe.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q6',
          text: 'Of the principalities of Kievan Rus\', only the Republic of Novgorod escaped occupation, but it paid tribute to the Mongols.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'The impact of the Mongol invasion on the territories of Kievan Rus\' was uneven.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '22' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q8',
          text: 'Centers such as Kiev never recovered from the devastation of the initial attack.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '22' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q9',
          text: 'The Mongols maintained sovereignty over eastern Russia from 1240 to 1480, and they controlled the upper Volga area, the territories of the former Volga Bulghar state, Siberia, the northern Caucasus, Bulgaria (for a time), the Crimea, and Khwarizm.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Golden Horde', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/21.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1237-12' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Subetei and the European Expedition', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'The Bulghars were defeated in 1236, and in December 1237 Subetei and Batu led an army of 600,000 across the frozen Volga River.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '2' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1238' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Subetei and the European Expedition', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Moscow, Vladimir, and other northern Russian principalities were destroyed before summer 1238.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '2' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1240-11' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Subetei and the European Expedition', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'In November 1240, after the rivers and marshes of what, in modern times, is the Ukraine had frozen enough to take the weight of cavalry, the Mongol army crossed the Dnieper River.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '3' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1240-12-06' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Subetei and the European Expedition', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q13',
        text: 'On December 6, it conquered Kiev, the seat of the grand prince and the Metropolitan See of Rus\'.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '3' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Kievan_Rus_in_1237_%28en%29.svg/1280px-Kievan_Rus_in_1237_%28en%29.svg.png',
    page: 'https://commons.wikimedia.org/wiki/File:Kievan_Rus_in_1237_(en).svg',
    credit: { creator: 'Goran tek-en' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
