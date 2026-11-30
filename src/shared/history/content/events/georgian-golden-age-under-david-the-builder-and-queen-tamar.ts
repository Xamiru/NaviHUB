import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'georgian-golden-age-under-david-the-builder-and-queen-tamar',
  names: [
    {
      text: 'Georgian Golden Age under David the Builder and Queen Tamar',
      lang: 'en',
      role: 'primary'
    }
  ],
  researched: '2026-11-21',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1099' },
        cites: [
          {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          }
        ],
        heldBy: [
          {
            kind: 'organization',
            name: 'Library of Congress, Federal Research Division (Georgia: A Country Study)'
          }
        ]
      },
      {
        value: { d: '1089' },
        cites: [
          { source: 'britannica-1911-georgia', loc: { section: 'GEORGIA', para: '4' } }
        ],
        heldBy: [
          { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1212' },
        cites: [
          {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:tbilisi',
      cites: [
        { source: 'britannica-1911-georgia', loc: { section: 'GEORGIA', para: '4' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-georgia',
      cites: [
        {
          source: 'loc-georgia-country-study-1994',
          loc: { section: 'Early History', para: '4' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'David IV the Builder',
      role: 'head-of-state',
      cites: [
        {
          source: 'loc-georgia-country-study-1994',
          loc: { section: 'Early History', para: '4' }
        }
      ]
    },
    {
      name: 'Queen Tamar',
      role: 'head-of-state',
      cites: [
        {
          source: 'loc-georgia-country-study-1994',
          loc: { section: 'Early History', para: '4' }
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
          text: 'Western and eastern Georgia were united under Bagrat V (r. 1027-72). In the next century, David IV (called the Builder, r. 1099-1125) initiated the Georgian golden age by driving the Turks from the country and expanding Georgian cultural and political influence southward into Armenia and eastward to the Caspian Sea.',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/georgia/3.htm' }
        },
        {
          id: 'q2',
          text: 'That era of unparalleled power and prestige for the Georgian monarchy concluded with the great literary flowering of Queen Tamar\'s reign (1184-1212). At the end of that period, Georgia was well known in the Christian West (and relied upon as an ally by the Crusaders).',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/georgia/3.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'With the help of the Kipchaks, a Mongol or Turkish race, from the steppe lands to the north of the Caucasus, whom he admitted into his country, David drove the Seljuks out of his domains and forced them back over the Armenian mountains.',
          lang: 'en',
          cite: { source: 'britannica-1911-georgia', loc: { section: 'GEORGIA', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Georgia'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'Outside the national boundaries, several provinces were dependent to some degree on Georgian power: the Trabzon Empire on the southern shore of the Black Sea, regions in the Caucasus to the north and east, and southern Azerbaijan.',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Early History', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/georgia/3.htm' }
        },
        {
          id: 'q5',
          text: 'The Mongol invasion in 1236 marked the beginning of a century of fragmentation and decline.',
          lang: 'en',
          cite: {
            source: 'loc-georgia-country-study-1994',
            loc: { section: 'Occupation and Inclusion in the Russian Empire', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/georgia/4.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1184' },
            cites: [
              { source: 'britannica-1911-georgia', loc: { section: 'GEORGIA', para: '4' } },
              {
                source: 'loc-georgia-country-study-1994',
                loc: { section: 'Early History', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Under George III. (1156–1184), a grandson of David II., Armenia was in part conquered, and Ani, one of its capitals, taken. George’s daughter Thamar or Tamara, who succeeded him, reigned over the kingdom as left by David II. and further extended her power over Trebizond, Erzerum, Tovin (in Armenia) and Kars.',
        lang: 'en',
        cite: { source: 'britannica-1911-georgia', loc: { section: 'GEORGIA', para: '4' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Georgia'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1236' },
            cites: [
              { source: 'britannica-1911-georgia', loc: { section: 'GEORGIA', para: '4' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'George IV. was succeeded by his sister Rusudan, whose capital was twice captured by the Persians and her kingdom overrun and fearfully devastated by the Mongols in 1236.',
        lang: 'en',
        cite: { source: 'britannica-1911-georgia', loc: { section: 'GEORGIA', para: '4' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Georgia'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/King_David_IV_the_Builder._Gelati_fresco.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:King_David_IV_the_Builder._Gelati_fresco.jpg',
    credit: { institution: 'National Archives of Georgia' },
    license: { id: 'public-domain' }
  }
})
