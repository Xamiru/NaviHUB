import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battles-of-legnica-and-mohi',
  names: [
    { text: 'Battles of Legnica and Mohi', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1241-04-09' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '4' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1241-04-11' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '6' }
          },
          {
            source: 'loc-hungary-country-study-1989',
            loc: { section: 'Politics and Society under Stephen\'s Successors', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['europe'],
  prominence: 2,
  places: [
    {
      ref: 'place:legnica',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '4' }
        }
      ]
    },
    {
      ref: 'place:budapest',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '6' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '1' }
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
          loc: { section: 'Subetei and the European Expedition', para: '1' }
        }
      ]
    },
    {
      key: 'europeans',
      name: 'Polish and allied European army',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '4' }
        }
      ]
    },
    {
      key: 'hungarians',
      name: 'Hungarian army',
      cites: [
        {
          source: 'loc-hungary-country-study-1989',
          loc: { section: 'Politics and Society under Stephen\'s Successors', para: '4' }
        }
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
          loc: { section: 'Subetei and the European Expedition', para: '1' }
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
          loc: { section: 'Subetei and the European Expedition', para: '1' }
        }
      ]
    },
    {
      name: 'Bela IV of Hungary',
      role: 'head-of-state',
      side: 'hungarians',
      cites: [
        {
          source: 'loc-hungary-country-study-1989',
          loc: { section: 'Politics and Society under Stephen\'s Successors', para: '4' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:mongol-invasion-of-kievan-rus',
      rel: 'preceded-by',
      cites: [
        { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Aware of the danger, Bela ordered the magnates and lesser nobles to mobilize. Few responded, and the Mongols routed Bela\'s army at Mohi on April 11, 1241.',
          lang: 'en',
          cite: {
            source: 'loc-hungary-country-study-1989',
            loc: { section: 'Politics and Society under Stephen\'s Successors', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/hungary/7.htm' }
        },
        {
          id: 'q2',
          text: 'The Mongol invasion cut a swath of destruction through the country in 1241; for fifty years after their withdrawal in 1242, Mongol nomads mounted devastating raids into Poland from bases in Ruthenia to the southeast.',
          lang: 'en',
          cite: {
            source: 'loc-poland-country-study-1992',
            loc: { section: 'The Medieval Era', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/poland/4.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Andrew II\'s son Bela IV (1235-79) tried with little success to reestablish royal preeminence by reacquiring lost crown lands. His efforts, however, created a deep rift between the crown and the magnates just as the Mongols were sweeping westward across Russia toward Europe.',
          lang: 'en',
          cite: {
            source: 'loc-hungary-country-study-1989',
            loc: { section: 'Politics and Society under Stephen\'s Successors', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/hungary/7.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'To the north was the horde of Kaidu Khan, three tumen strong, protecting the right flank of the main body. Kaidu swept through Lithuania and Poland; on March 18 he destroyed the Polish army at Cracow. He detached a tumen to raid along the Baltic coast and with the remainder headed westward into Silesia.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
        },
        {
          id: 'q5',
          text: 'Meanwhile, a horde of three tumen under Kadan, another son of Ogedei, protected the southern flank and advanced through Transylvania, into the Danube Valley, and into Hungary.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
        },
        {
          id: 'q6',
          text: 'The Mongols then seized Pest, and they spent the rest of the year consolidating their control of Hungary east of the Danube River.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'Late in 1241, the Mongols were ready to move again. In December the army crossed the frozen Danube. Scouting parties raided into northern Italy toward Venice and Treviso, and up the Danube toward Vienna. But suddenly the advance halted. Word had come, by way of the incredibly swift Mongol messenger service, that Ogedei had died on December 11.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '7' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
        },
        {
          id: 'q8',
          text: 'The yasaq explicitly provided that after the death of the ruler all offspring of the house of Chinggis Khan, wherever they might be, must return to Mongolia to take part in the election of the new khan. From the outskirts of Vienna and Venice, the tumen countermarched, never to reappear.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
        },
        {
          id: 'q9',
          text: 'The Mongols withdrew, sparing Bela and what remained of his kingdom.',
          lang: 'en',
          cite: {
            source: 'loc-hungary-country-study-1989',
            loc: { section: 'Politics and Society under Stephen\'s Successors', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/hungary/7.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1241-04-09' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Subetei and the European Expedition', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'On April 9, 1241, at Liegnitz (Legnica, in Poland), the more disciplined Mongol army decisively defeated a numerically superior combined European army in a bitterly contested battle.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '4' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1241-04-11' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Subetei and the European Expedition', para: '6' }
              },
              {
                source: 'loc-hungary-country-study-1989',
                loc: { section: 'Politics and Society under Stephen\'s Successors', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Batu led the central force across the Carpathian Mountains in early April 1241, lured the army of King Bela IV of Hungary into battle at the Sajo River on April 11, and annihilated it.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Subetei and the European Expedition', para: '6' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Battle_of_Mohi_1241.PNG/1280px-Battle_of_Mohi_1241.PNG',
    page: 'https://commons.wikimedia.org/wiki/File:Battle_of_Mohi_1241.PNG',
    credit: { institution: 'Österreichische Nationalbibliothek', creator: 'Anonymous illumination' },
    license: { id: 'public-domain' }
  }
})
