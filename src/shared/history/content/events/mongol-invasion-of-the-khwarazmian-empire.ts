import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'mongol-invasion-of-the-khwarazmian-empire',
  names: [
    { text: 'Mongol invasion of the Khwarazmian Empire', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1219' },
        cites: [
          {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '3' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1223' },
        cites: [
          {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '6' }
          },
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:bukhara',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'place:samarkand',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'place:balkh',
      cites: [
        {
          source: 'loc-iran-country-study-1987',
          loc: { section: 'Invasions of the Mongols and Tamerlane', para: '1' }
        }
      ]
    },
    {
      ref: 'place:herat',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'place:otrar',
      cites: [
        { source: 'iranica-bosworth-otrar', loc: { section: 'OTRĀR', para: '1' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    }
  ],
  sides: [
    {
      key: 'mongols',
      name: 'Mongols',
      polity: 'polity:mongol-empire',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      key: 'khwarazmians',
      name: 'Khwarazmian Empire',
      polity: 'polity:khwarazmian-empire',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:genghis-khan',
      role: 'leader',
      side: 'mongols',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'person:muhammad-ii-of-khwarazm',
      role: 'leader',
      side: 'khwarazmians',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      name: 'Jebe',
      role: 'commander',
      side: 'mongols',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '6' }
        }
      ]
    },
    {
      name: 'Sübedei',
      role: 'commander',
      side: 'mongols',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '6' }
        }
      ]
    },
    {
      name: 'Tolui',
      role: 'commander',
      side: 'mongols',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'person:jalal-al-din-mingburnu',
      role: 'leader',
      side: 'khwarazmians',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:otrar-incident',
      rel: 'caused-by',
      cites: [
        { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } }
      ]
    },
    {
      ref: 'event:battle-of-the-indus',
      rel: 'led-to',
      cites: [
        {
          source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
          loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '2' }
        }
      ]
    },
    { ref: 'period:mongol-invasions-of-iran', rel: 'related' },
    { ref: 'event:rise-of-the-khwarazmshahs', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Mongols had been present in the Islamic world since the invasion of Čengiz Khan in 1219.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '3' }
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
          id: 'q2',
          text: 'The Qara-Khitan were reduced in about 1218, and in the same year the massacre by the Ḵᵛārazmšāh’s governor at Otrār of a group of merchants, acting as envoys on Čengiz Khan’s behalf, furnished a pretext for his seven-year campaign against the Khwarazmian empire (615-621/1218-1224).',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'The great Transoxanian cities, Bukhara and Samarkand, fell and were sacked. But their fate was mild compared with that meted out to Khorasan at the hands of Čengīz Khan’s youngest son, Tolui (Tūlī). According to the contemporary historians the province was devastated, its cities razed to the ground, and its people massacred in the millions.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q4',
          text: 'Towns which surrendered without a struggle fared better than those which resisted, particularly when the siege had claimed the lives of prominent Mongols: At Bāmiān in 618/1221, where Čengiz Khan’s favorite grandson was killed, every living creature was massacred.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'The Mongol invasion was disastrous to the Iranians.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Invasions of the Mongols and Tamerlane', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/10.htm' }
        },
        {
          id: 'q6',
          text: 'The Mongol conquest of Central Asia, which took place from 1219 to 1225, led to a wholesale change in the population of Mawarannahr.',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'The Mongol Period', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/uzbekistan/4.htm' }
        },
        {
          id: 'q7',
          text: 'Čengīz Khan did not leave a coherent, stable government in the former lands of the Ḵᵛārazmšāh.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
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
            value: { d: '1219' },
            cites: [
              {
                source: 'iranica-morgan-chinggis-khan',
                loc: { section: 'ČENGĪZ KHAN', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'The Mongols invaded Transoxania in 616/1219 in a carefully coordinated three pronged attack.',
        lang: 'en',
        cite: { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '5' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/chinggis-khan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1220' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Conquest of Khwarizm', para: '1' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Chinggis retaliated with a force of more than 200,000 troops, and Khwarizm was eradicated by 1220.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Conquest of Khwarizm', para: '1' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/12.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1223' },
            cites: [
              {
                source: 'iranica-morgan-chinggis-khan',
                loc: { section: 'ČENGĪZ KHAN', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Čengīz left the Islamic world to return to Mongolia in 620/1223.',
        lang: 'en',
        cite: { source: 'iranica-morgan-chinggis-khan', loc: { section: 'ČENGĪZ KHAN', para: '6' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/chinggis-khan'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/54/Mongol_siege.png',
    page: 'https://commons.wikimedia.org/wiki/File:Mongol_siege.png',
    credit: { institution: 'Edinburgh University Library', creator: 'Rashid al-Din' },
    license: { id: 'public-domain' }
  }
})
