import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'oghuz-revolt-and-captivity-of-sanjar',
  names: [
    { text: 'Oghuz revolt and the captivity of Sanjar', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'uprising',
  start: {
    alts: [
      {
        value: { d: '1153' },
        cites: [
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
          },
          { source: 'iranica-bosworth-golden-gozz', loc: { section: 'ḠOZZ', para: '34' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1156' },
        cites: [
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  prominence: 2,
  places: [
    {
      ref: 'place:merv',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'saljuqs',
      name: 'The Saljuq sultan and his commanders',
      polity: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
        }
      ]
    },
    {
      key: 'ghozz',
      name: 'The Ḡozz',
      cites: [
        { source: 'iranica-bosworth-golden-gozz', loc: { section: 'ḠOZZ', para: '34' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:sanjar',
      role: 'victim',
      side: 'saljuqs',
      cites: [
        { source: 'iranica-bosworth-golden-gozz', loc: { section: 'ḠOZZ', para: '34' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:reign-of-sanjar',
      rel: 'preceded-by',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
        }
      ]
    },
    {
      ref: 'event:ghurid-conquest-of-northern-india',
      rel: 'contributed-to',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '6' } }
      ]
    },
    {
      ref: 'event:rise-of-the-khwarazmshahs',
      rel: 'contributed-to',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '2' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In the last years of Sultan Sanjar’s reign, in 548/1153, the Ḡozz burst out into rebellion, captured Sanjar and took him around with them for three years as their prisoner',
          lang: 'en',
          cite: { source: 'iranica-bosworth-golden-gozz', loc: { section: 'ḠOZZ', para: '34' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/gozz' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Other Turkman elements settled within those regions of the empire suitable for pastoral nomadism, such as Khorasan, Azarbaijan, the uplands of Fārs, and the steppes of Kermān.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-golden-gozz', loc: { section: 'ḠOZZ', para: '34' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/gozz' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'The Turkmen wreaked unprecedented damage upon Khorasan’s infrastructure and resources (Nišāpuri, pp. 63-67), and the province fell into eclipse.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q4',
          text: 'After his death, Turkish amirs, Ḡozz tribal forces, and regional powers were competing for the control of Khorasan, and after a long period of political fragmentation, the province was eventually absorbed into the Khwarazmian empire in the early 13th century',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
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
            value: { d: '1153' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'In the end, the collapse of Sanjar’s rule was caused by the Saljuqs’ own tribe, when the sultan suffered a startling defeat at the hands of a Ḡozz rabble in 548/1153.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1156' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Sanjar finally escaped from Ḡozz captivity in the autumn of 551/1156, and half a year later, in the spring of 552/ 1157, he died in Marv.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Map_of_the_Seljuk_Empire_%281092%29.png/1280px-Map_of_the_Seljuk_Empire_%281092%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Seljuk_Empire_(1092).png',
    credit: { creator: 'Ktrinko' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
