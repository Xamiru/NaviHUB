import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'fall-of-the-yuan-dynasty',
  names: [
    { text: 'Fall of the Yuan Dynasty', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'dissolution',
  start: {
    alts: [
      {
        value: { d: '1368' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '6' }
          },
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'The Chinese Regain Power', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1388' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '6' }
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
          loc: { section: 'The Yuan Dynasty', para: '6' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:yuan-dynasty',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Yuan Dynasty', para: '6' }
        }
      ]
    },
    {
      ref: 'polity:ming-dynasty',
      cites: [
        {
          source: 'loc-china-country-study-1987',
          loc: { section: 'The Chinese Regain Power', para: '1' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:toghon-temur',
      role: 'head-of-state',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Yuan Dynasty', para: '6' }
        }
      ]
    },
    {
      ref: 'person:zhu-yuanzhang',
      role: 'leader',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Yuan Dynasty', para: '6' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:founding-of-the-ming-dynasty',
      rel: 'led-to',
      cites: [
        {
          source: 'loc-china-country-study-1987',
          loc: { section: 'The Chinese Regain Power', para: '1' }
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
          text: 'The last of the nine successors of Khubilai was expelled from Dadu in 1368 by Zhu Yuanzhang, the founder of the Ming Dynasty (1368-1644), and died in Karakorum in 1370.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        },
        {
          id: 'q2',
          text: 'China was torn by dissension and unrest; bandits ranged the country without interference from the weakening Yuan armies.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        }
      ]
    },
    {
      kind: 'causes',
      quotes: [
        {
          id: 'q3',
          text: 'The Han were discriminated against socially and politically.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/china/10.htm' }
        },
        {
          id: 'q4',
          text: 'All important central and regional posts were monopolized by Mongols, who also preferred employing non-Chinese from other parts of the Mongol domain--Central Asia, the Middle East, and even Europe--in those positions for which no Mongol could be found.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/china/10.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'Contributing to the eventual Mongol decline in Eurasia was a bitter war with Timur, also known as Timur Lenk (or Timur the Lame, from which Tamerlane is derived).',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Mongol Decline', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/22.htm' }
        },
        {
          id: 'q6',
          text: 'Although Zhu, who adopted Mongol military methods, drove the Mongols out of China, he did not destroy their power.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1380' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'The Yuan Dynasty', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'A later Chinese army invaded Mongolia in 1380.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Yuan Dynasty', para: '6' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1388' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'The Yuan Dynasty', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'In 1388 a decisive victory was won; about 70,000 Mongols were taken prisoner, and Karakorum was annihilated.',
        lang: 'en',
        cite: {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Yuan Dynasty', para: '6' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Red_Turban_regional_powers_1350%E2%80%931360.png/1280px-Red_Turban_regional_powers_1350%E2%80%931360.png',
    page: 'https://commons.wikimedia.org/wiki/File:Red_Turban_regional_powers_1350%E2%80%931360.png',
    credit: { creator: 'Joko2468' },
    license: { id: 'cc0' }
  }
})
