import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'peace-of-aleppo',
  names: [
    { text: 'Peace of Aleppo', lang: 'en', role: 'primary' },
    {
      text: 'Treaty of Aleppo',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '8' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'treaty',
  start: {
    alts: [
      {
        value: { d: '1323' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '21' }
          },
          { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '6' } }
        ]
      }
    ]
  },
  regions: ['mena', 'iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:aleppo',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '8' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '8' }
        }
      ]
    },
    {
      ref: 'polity:mamluk-sultanate',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '8' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:amir-chupan',
      role: 'negotiator',
      cites: [
        { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '6' } }
      ]
    },
    {
      ref: 'person:abu-said-bahadur-khan',
      role: 'leader',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '8' }
        }
      ]
    },
    {
      name: 'Majd-al-Sallāmi',
      role: 'negotiator',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '19' }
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
          text: 'An important development in the realm of foreign relations was the end of hostilities with the Mamluks.',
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
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In general, the Mamluks had the upper hand in this sixty-year war along the frontier, in the use of espionage and in the major field battles.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '21' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'It was recognition of their inability to defeat the Mamluks that apparently impelled the Mongol ruling group in Iran to initiate the negotiations that led to the peace treaty of 1323.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '21' }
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
            value: { d: '1320' },
            cites: [
              {
                source: 'iranica-jackson-abu-said-bahador-khan',
                loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '8' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'In 720/1320 a merchant named Maǰd-al-dīn Sallāmī was responsible for beginning negotiations between the two powers which resulted in the treaty of Aleppo two years later, thus bringing to a close the six decades of intermittent hostilities that dated from Hülegü’s invasion of Syria in 658/1260 and the Mongol defeat at ʿAyn Jālūt.',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '8' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1323' },
            cites: [
              { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '6' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Čobān’s diplomacy intensified from the moment he assumed effective authority as Abū Saʿīd’s regent, and a stream of embassies culminated in a negotiated peace between the Mongols and the Mamluks in 723/1323',
        lang: 'en',
        cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '6' } },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Aleppo_Citadel_05_-_Inner_gate.jpg/1280px-Aleppo_Citadel_05_-_Inner_gate.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Aleppo_Citadel_05_-_Inner_gate.jpg',
    credit: { creator: 'Bernard Gagnon' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  }
})
