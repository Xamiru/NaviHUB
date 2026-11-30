import { definePolity } from '../../schema'

export default definePolity({
  id: 'ilkhanate',
  names: [
    { text: 'Ilkhanate', lang: 'en', role: 'primary' },
    {
      text: 'Il-khanid state',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '6' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  polityType: 'khanate',
  start: {
    alts: [
      {
        value: { d: '1256' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          },
          {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1335' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '19' }
          }
        ],
        heldBy: [
          {
            kind: 'scholar',
            name: 'Reuven Amitai (the ruling house ends with Abu Saʿid)',
            discipline: 'historian'
          }
        ]
      },
      {
        value: { d: '1353' },
        cites: [
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '2' }
          }
        ],
        heldBy: [
          {
            kind: 'scholar',
            name: 'Peter Jackson (the Il-khans ruled in Iran until 754/1353)',
            discipline: 'historian'
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena', 'russia-central-asia'],
  prominence: 1,
  capitals: [
    {
      ref: 'place:maragheh',
      cites: [
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '12' }
        }
      ]
    },
    {
      ref: 'place:tabriz',
      start: {
        alts: [
          {
            value: { d: '1265' },
            cites: [
              { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '4' } }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '4' } }
      ]
    }
  ],
  predecessors: [
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '7' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 178084 }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Map_of_the_Ilkhanate_%28with_text%29.png/1280px-Map_of_the_Ilkhanate_%28with_text%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Ilkhanate_(with_text).png',
    credit: { creator: 'naturalearthdata.com' },
    license: { id: 'cc0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'A branch of Čengiz Khan’s family, known as the Il-khans, ruled in Iran until 754/1353',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '2' }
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
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'By 1256, Hülegü had all but eliminated the Ismāʿilis as an independent force in Persia (although individual forts remained independent for some time, even years), and had moved with the bulk of his army to Azarbaijan, which was to become the center of the Il-khanid state.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'From about this time we can talk about an independent Il-khanid state, within the context of the breakup of the united Mongol empire.',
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
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'Abaqa’s reign (1265-82) was one of consolidation; there were no more conquests, but the state was more institutionalized and enjoyed relative internal stability.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q5',
          text: 'The new Il-khan (r. 1291-95) was known among Mongols and the wider population for his moral turpitude and extravagance.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '10' }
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
          id: 'q6',
          text: 'With the unexpected death in 1335 of Abu Saʿid, who had set out to meet the reported advances of an invasion from the Golden Horde, the ruling house basically came to an end.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    }
  ]
})
