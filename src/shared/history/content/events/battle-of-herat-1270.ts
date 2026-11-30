import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-herat-1270',
  names: [
    { text: 'Battle of Herat (1270)', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1270-07-22' },
        cites: [
          { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  prominence: 3,
  places: [
    {
      ref: 'place:herat',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:abaqa-khan',
      role: 'commander',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } }
      ]
    },
    {
      name: 'Baraq',
      role: 'commander',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } }
      ]
    }
  ],
  related: [
    { ref: 'event:berke-hulegu-war', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In the realm of foreign relations, perhaps the most important development was the war with the Chaghatayid Khan Baraq.',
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
          id: 'q2',
          text: 'Baraq, the ruler of the Čaḡatay khanate, invaded Khorasan and defeated an army sent against him under Il-khan’s brother Tübšin.',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'Baraq died soon after his return to Turkestan, and the Il-khan took advantage of the ensuing upheavals to send, at the instigation of a renegade Čaḡatay officer, an army which sacked Bokhara in 670/1272-73.',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1270-07-22' },
            cites: [
              { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'Only after Tegüder’s capture did Abaqa move east, routing Baraq’s army in a grimly fought engagement near Herat on 1 Ḏu’l-ḥeǰǰa 668/22 July 1270.',
        lang: 'en',
        cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '2' } },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/AbaqaOnHorseArghunStandingGhazanAsAChild.jpg/1280px-AbaqaOnHorseArghunStandingGhazanAsAChild.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:AbaqaOnHorseArghunStandingGhazanAsAChild.jpg',
    credit: { creator: 'Rashid al-Din Hamadani' },
    license: { id: 'public-domain' }
  }
})
