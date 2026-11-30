import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'mongol-conquest-of-the-jin',
  names: [
    { text: 'Mongol Conquest of the Jin', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1211' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Early Wars in China', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1234' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Early Wars in China', para: '2' }
          },
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 2,
  places: [
    {
      ref: 'place:beijing',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Early Wars in China', para: '2' }
        }
      ]
    },
    {
      ref: 'place:kaifeng',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Early Wars in China', para: '2' }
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
          loc: { section: 'Early Wars in China', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:southern-song',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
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
          loc: { section: 'Early Wars in China', para: '1' }
        }
      ]
    },
    {
      key: 'jin',
      name: 'Jin',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Early Wars in China', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:genghis-khan',
      role: 'leader',
      side: 'mongols',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Early Wars in China', para: '1' }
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
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
        }
      ]
    },
    {
      name: 'Ogedei',
      role: 'commander',
      side: 'mongols',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '2' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:founding-of-the-mongol-empire',
      rel: 'preceded-by',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
        }
      ]
    },
    {
      ref: 'event:fall-of-the-southern-song',
      rel: 'led-to',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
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
          text: 'A major goal of Chinggis was the conquest of Jin, both to avenge earlier defeats and to gain the riches of northern China. He declared war in 1211, and at first the pattern of operations against Jin was the same as it had been against Western Xia.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Early Wars in China', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/11.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'The principal Borjigin Mongol leader, Kabul Khan, began a series of raids into Jin in 1135.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        },
        {
          id: 'q3',
          text: 'At the time of his first kuriltai at Karakorum, Chinggis already was engaged in a dispute with Western Xia, the first of his wars of conquest.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The Mongols were victorious in the field, but they were frustrated in their efforts to take major cities.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Early Wars in China', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/11.htm' }
        },
        {
          id: 'q5',
          text: 'The Jin emperor did not surrender, however, but removed his capital to Kaifeng.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Early Wars in China', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/11.htm' }
        },
        {
          id: 'q6',
          text: 'That same year, Ogedei decided to destroy Jin. He formed an alliance with the Song, then sent Tului southward with a large army into Jin territory.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
        },
        {
          id: 'q7',
          text: 'He continued on to besiege Kaifeng, the Jin capital. Despite the defenders\' skillful use of explosives, the city fell to the Mongols after a year\'s siege. Subetei then completed the conquest of the Jin empire, driving many of the Jurchen back into their original homeland, but absorbing others into the Mongol army for the further conquest of China.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q8',
          text: 'Ogedei committed the Mongols, whose total population could not have exceeded 1 million, to an offensive war against the most populous nation on earth, while other Mongol armies were invading Iran, Anatolia, Syria, and the steppes of western Siberia and Russia.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1232' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'In 1232 in the middle of the campaign, Tului died, and Subetei took command.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1234' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Ogedei refused to divide the conquered region with the Song, which in 1234 attempted to seize part of the former Jin empire. This was the signal for another war, which lasted fortyfive years.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Mongol_Invasion_of_China.png',
    page: 'https://commons.wikimedia.org/wiki/File:Mongol_Invasion_of_China.png',
    credit: { creator: 'SY' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
