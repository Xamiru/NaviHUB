import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'founding-of-tenochtitlan',
  names: [
    { text: 'Founding of Tenochtitlan', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'founding',
  start: {
    alts: [
      {
        value: { d: '1325', approx: true },
        cites: [
          { source: 'britannica-1911-mexico', loc: { section: 'MEXICO', para: '292' } },
          { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '2' } }
        ]
      }
    ]
  },
  regions: ['latin-america'],
  prominence: 3,
  places: [
    {
      ref: 'place:tenochtitlan',
      cites: [
        { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '2' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:aztec-empire',
      cites: [
        { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '2' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The last nomadic arrivals in the valley were the Mexica, more commonly known as the Aztec.',
          lang: 'en',
          cite: { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mexico/5.htm' }
        },
        {
          id: 'q2',
          text: 'After much wandering and a few wars, in the early 1300s, the Aztec reached the marshy islands in Lago de Texcoco (site of present-day Mexico City), where they saw an eagle perching on a cactus tree and holding a snake in its beak (an image reproduced on the modern Mexican flag). According to Aztec legend, this was a sign indicating where they should build their new capital city. Tenochtitlán was eventually built on an island in Lago de Texcoco and gradually became an important center in the area.',
          lang: 'en',
          cite: { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mexico/5.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Throughout its long history of human habitation, the Valley of Mexico drew people from Mesoamerica who were attracted by its abundant sources of water, easy communication, and plentiful game and vegetation.',
          lang: 'en',
          cite: { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mexico/5.htm' }
        },
        {
          id: 'q4',
          text: 'According to legend, the Aztec came from Aztlán, a mythical place to the north of the Valley of Mexico around A.D. 1100.',
          lang: 'en',
          cite: { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mexico/5.htm' }
        },
        {
          id: 'q5',
          text: 'Before the settlement at Tenochtitlán, Aztec society was quite simple in its organization and was composed of peasants, warriors, and priest-rulers.',
          lang: 'en',
          cite: { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '3' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mexico/5.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The political structure of the Aztec empire was based on a loose coalition of city-states under the fiscal control of Tenochtitlán.',
          lang: 'en',
          cite: { source: 'loc-mexico-country-study-1996', loc: { section: 'The Aztec', para: '4' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mexico/5.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/0e/The_Eagle%2C_the_Snake%2C_and_the_Cactus_in_the_Founding_of_Tenochtitlan_WDL6749.png',
    page: 'https://commons.wikimedia.org/wiki/File:The_Eagle,_the_Snake,_and_the_Cactus_in_the_Founding_of_Tenochtitlan_WDL6749.png',
    credit: { creator: 'Juan de Tovar' },
    license: { id: 'public-domain' }
  }
})
