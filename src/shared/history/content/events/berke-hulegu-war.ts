import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'berke-hulegu-war',
  names: [
    { text: 'Berke–Hülegü war', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1262' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
          },
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '7' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1267' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  prominence: 3,
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
        }
      ]
    },
    {
      ref: 'polity:golden-horde',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'ilkhanate',
      name: 'Il-khanate',
      polity: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
        }
      ]
    },
    {
      key: 'golden-horde',
      name: 'Golden Horde',
      polity: 'polity:golden-horde',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:hulegu',
      role: 'leader',
      side: 'ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
        }
      ]
    },
    {
      name: 'Berke',
      role: 'leader',
      side: 'golden-horde',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
        }
      ]
    },
    {
      ref: 'person:abaqa-khan',
      role: 'commander',
      side: 'ilkhanate',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '7' } }
      ]
    },
    {
      name: 'Nogai',
      role: 'commander',
      side: 'golden-horde',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '7' } }
      ]
    }
  ],
  related: [
    { ref: 'event:battle-of-ain-jalut', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The dissolution of the united empire is also symbolized by the outbreak of war between the two cousins, Hülegü and the Jochid Khan Berke, in the winter of 1261-62, although sustained fighting only began in the summer of 1262.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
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
          text: 'Tensions had been building for years between Hülegü and his cousin Berke (the son of Joči), khan of the Golden Horde, the origins of which were the perceived infringement of Jochid rights in the Caucasus and Azarbaijan, as well as the failure to send revenues to the Golden Horde from the territory under Hülegü’s control.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        },
        {
          id: 'q3',
          text: 'Hülegü was thereby able to appropriate lands south of the Caucasus (Arrān, Azarbaijan, and Hamadān), which the Golden Horde claimed on the grounds of Čengiz Khan’s division of territory among his sons',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-golden-horde',
            loc: { section: 'GOLDEN HORDE', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/golden-horde'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'Under the command of Hülegü, the Il-khanid army forced the Jochid forces, led by prince Nogai, back into the Qipchaq steppe.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        },
        {
          id: 'q6',
          text: 'War between the two Mongol neighbors erupted upon Hülegü’s death in 1265 and continued in a desultory fashion along the river until Berke’s death in 1267.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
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
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'The main significance of the conflict was that it helped to tie down Ilkhanid troops in the region and contributed to the encirclement of Mongol Persia, as from 1262-63 the Golden Horde was allied with the Mamluk sultans of Egypt, who were of Qepčaq origin and therefore of the same stock as the khans’ own subjects.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-golden-horde',
            loc: { section: 'GOLDEN HORDE', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/golden-horde'
          }
        },
        {
          id: 'q8',
          text: 'In general, intermittent war with the Golden Horde, or the threat of it, plagued the Il-khanids and was an important factor contributing to their inability to pursue the war against the Mamluk sultans, allies of the khans of the Golden Horde.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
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
            value: { d: '1263-01' },
            cites: [
              {
                source: 'iranica-amitai-hulagu-khan',
                loc: { section: 'HULĀGU KHAN', para: '7' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'The Il-khanid force was defeated in mid-January 1263; while fleeing across the frozen Terek river in the Caucasus the ice broke beneath them, drowning much of Abaqa’s army, although the prince himself survived.',
        lang: 'en',
        cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '7' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/hulagu-khan'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/MongolEmpireDivisions1300.png/1280px-MongolEmpireDivisions1300.png',
    page: 'https://commons.wikimedia.org/wiki/File:MongolEmpireDivisions1300.png',
    credit: { creator: 'Gabagool' },
    license: { id: 'cc-by', version: '3.0', url: 'https://creativecommons.org/licenses/by/3.0' }
  }
})
