import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'muzaffarid-conquest-of-shiraz',
  names: [
    { text: 'Muzaffarid conquest of Shiraz', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1353' },
        cites: [
          { source: 'iranica-wing-mozaffarids', loc: { section: 'MOZAFFARIDS', para: '7' } },
          {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '18' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Patrick Wing', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1354' },
        cites: [
          {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:shiraz',
      cites: [
        { source: 'iranica-wing-mozaffarids', loc: { section: 'MOZAFFARIDS', para: '7' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:muzaffarids',
      cites: [
        { source: 'iranica-wing-mozaffarids', loc: { section: 'MOZAFFARIDS', para: '7' } }
      ]
    },
    {
      ref: 'polity:injuids',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '1' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:abu-ishaq-inju',
      role: 'leader',
      cites: [
        {
          source: 'iranica-limbert-abu-eshaq-inju',
          loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '8' }
        }
      ]
    },
    {
      name: 'Mobārez-al-Din Moḥammad',
      role: 'commander',
      cites: [
        { source: 'iranica-wing-mozaffarids', loc: { section: 'MOZAFFARIDS', para: '7' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In 754/1353 Mobārez al-Din conquered Shiraz, and Abu Esḥāq fled, eventually to Isfahan.',
          lang: 'en',
          cite: { source: 'iranica-wing-mozaffarids', loc: { section: 'MOZAFFARIDS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mozaffarids'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Abu Esḥāq and Mobārez-al-Din Moḥammad would clash for the next ten years for control of Fars, a province far wealthier than Kerman.',
          lang: 'en',
          cite: { source: 'iranica-wing-mozaffarids', loc: { section: 'MOZAFFARIDS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mozaffarids'
          }
        },
        {
          id: 'q3',
          text: 'Abu Esḥāq squandered his wealth on these disastrous military campaigns that eventually caused his downfall.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '21' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'Following his last victory outside Kermān, Amir Mo-ḥammad b. Moẓaffar used his captured booty to take the offensive against Abu Esḥāq in Shiraz',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '21' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        },
        {
          id: 'q6',
          text: 'Abu Esḥāq’s fatal mistake was alienating these Shirazi neighborhood chiefs.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '27' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'Throughout the period of his independent rule, Mobārez-al-Din Moḥammad cultivated his public image as defender and enforcer of Sunni Islam.',
          lang: 'en',
          cite: { source: 'iranica-wing-mozaffarids', loc: { section: 'MOZAFFARIDS', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mozaffarids'
          }
        },
        {
          id: 'q8',
          text: 'A year after taking Shiraz, the Mozaffarids lost the city briefly to an Inju counter-attack.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '28' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        },
        {
          id: 'q9',
          text: 'Pursued by the Mozaffarids, Abū Esḥāq fled to Isfahan, where he was captured in 758/1357.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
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
            value: { d: '1353' },
            cites: [
              {
                source: 'iranica-wing-mozaffarids',
                loc: { section: 'MOZAFFARIDS', para: '7' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Shiraz withstood a six-month siege, and fell only after the kolū (neighborhood leader) of the Mūrdestān quarter, fearing for his life, betrayed Abū Esḥāq by opening the western (Bayżāʾ) gate of the city to the Mozaffarids.',
        lang: 'en',
        cite: {
          source: 'iranica-limbert-abu-eshaq-inju',
          loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '8' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Silver_dinar_of_Mubariz_al-Din_Muhammad.png',
    page: 'https://commons.wikimedia.org/wiki/File:Silver_dinar_of_Mubariz_al-Din_Muhammad.png',
    credit: { institution: 'Numista' },
    license: { id: 'public-domain' }
  }
})
