import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'mongol-invasions-of-japan',
  names: [
    { text: 'Mongol Invasions of Japan', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1274' },
        cites: [
          {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1281' },
        cites: [
          {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:hakata',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kamakura-shogunate',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:yuan-dynasty',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'mongols',
      name: 'Mongol, Chinese, and Korean force',
      polity: 'polity:yuan-dynasty',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        }
      ]
    },
    {
      key: 'japan',
      name: 'Japanese defenders',
      polity: 'polity:kamakura-shogunate',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:kublai-khan',
      role: 'leader',
      side: 'mongols',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:kublai-khan-and-the-yuan-dynasty',
      rel: 'caused-by',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        }
      ]
    },
    {
      ref: 'event:kenmu-restoration',
      rel: 'related',
      cites: [
        {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '3' }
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
          text: 'The repulsions of two Mongol invasions were momentous events in Japanese history.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
        },
        {
          id: 'q2',
          text: 'After the failure of two invasion attempts against Japan in 1274 and 1281, Khubilai also gave up his goal of expansion to the east.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Japanese relations with China had been terminated in the mid-ninth century after the deterioration of late Tang China and the turning inward of the Heian court.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
        },
        {
          id: 'q4',
          text: 'At a time when the bakufu had little interest in foreign affairs and ignored communications from China and Koryo (as Korea was then known), news arrived in 1268 of a new Mongol regime in Beijing. Its leader, Khubilai Khan, demanded that the Japanese pay tribute to the new Yuan Dynasty (1279-1368) and threatened reprisals if they failed to do so. Unused to such threats, Kyoto raised the diplomatic counter of Japan\'s divine origin, rejected the Mongol demands, dismissed the Korean messengers, and started defensive preparations.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'Long-standing fears of the Chinese threat to Japan were reinforced, and the Korean Peninsula became regarded as "an arrow pointed at the heart of Japan."',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
        },
        {
          id: 'q6',
          text: 'The Japanese victory, however, gave the bushi a sense of fighting superiority that remained with Japan\'s soldiers until 1945.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
        },
        {
          id: 'q7',
          text: 'The invasions also caused disaffection among those who expected recompense for their help in defeating the Mongols.',
          lang: 'en',
          cite: {
            source: 'loc-japan-country-study-1994',
            loc: { section: 'Mongol Invasions', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1274' },
            cites: [
              {
                source: 'loc-japan-country-study-1994',
                loc: { section: 'Mongol Invasions', para: '1' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'After further unsuccessful entreaties, the first Mongol invasion took place in 1274. More than 600 ships carried a combined Mongol, Chinese, and Korean force of 23,000 troops armed with catapults, combustible missiles, and bows and arrows. In fighting, these soldiers grouped in close cavalry formations against samurai, who were accustomed to one-on-one combat. Local Japanese forces at Hakata, on northern Kyushu, defended against the superior mainland force, which, after one day of fighting was decimated by the onslaught of a sudden typhoon.',
        lang: 'en',
        cite: {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1281' },
            cites: [
              {
                source: 'loc-japan-country-study-1994',
                loc: { section: 'Mongol Invasions', para: '1' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Khubilai realized that nature, not military incompetence, had been the cause of his forces\' failure so, in 1281, he launched a second invasion. Seven weeks of fighting took place in northwestern Kyushu before another typhoon struck, again destroying the Mongol fleet.',
        lang: 'en',
        cite: {
          source: 'loc-japan-country-study-1994',
          loc: { section: 'Mongol Invasions', para: '1' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/japan/13.htm' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/M%C5%8Dko_Sh%C5%ABrai_Ekotoba_Mongol_Invasion_Takezaki_Suenaga_2_Page_5-7.jpg/1280px-M%C5%8Dko_Sh%C5%ABrai_Ekotoba_Mongol_Invasion_Takezaki_Suenaga_2_Page_5-7.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:M%C5%8Dko_Sh%C5%ABrai_Ekotoba_Mongol_Invasion_Takezaki_Suenaga_2_Page_5-7.jpg',
    credit: { institution: 'National Diet Library, Tokyo', creator: 'Tosa Nagataka' },
    license: { id: 'public-domain' }
  }
})
