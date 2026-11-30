import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'fall-of-acre',
  names: [
    { text: 'Fall of Acre', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1291' },
        cites: [
          { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
          {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'The Lusignan and Venetian Eras', para: '2' }
          },
          {
            source: 'loc-lebanon-country-study-1987',
            loc: { section: 'The Crusades', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:acre',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
        {
          source: 'loc-cyprus-country-study-1991',
          loc: { section: 'The Lusignan and Venetian Eras', para: '2' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:mamluk-sultanate',
      cites: [
        {
          source: 'loc-cyprus-country-study-1991',
          loc: { section: 'The Lusignan and Venetian Eras', para: '2' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'mamluks',
      name: 'Mamluks of Egypt',
      polity: 'polity:mamluk-sultanate',
      cites: [
        {
          source: 'loc-cyprus-country-study-1991',
          loc: { section: 'The Lusignan and Venetian Eras', para: '2' }
        }
      ]
    },
    {
      key: 'crusaders',
      name: 'Crusaders',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-ain-jalut',
      rel: 'related',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '5' }
        }
      ]
    },
    { ref: 'event:battle-of-hattin-and-the-fall-of-jerusalem', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'With the fall of Acre in 1291, the remaining Christian positions were given up, and the Frankish lords and merchants retreated to Cyprus, which became a staging area for spasmodic and unprofitable attacks on Syria.',
          lang: 'en',
          cite: {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'The Lusignan and Venetian Eras', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/cyprus/6.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In 1100 the Crusaders established the Latin Kingdom of Jerusalem, which remained until the famous Muslim general Salah ad Din (Saladin) defeated them at the decisive Battle of Hattin in 1187.',
          lang: 'en',
          cite: { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/israel/6.htm' }
        },
        {
          id: 'q3',
          text: 'In the thirteenth century, the kings of Cyprus, particularly Hugh III (reigned 1267-84), tried to assist the Latin Christians of the Syrian mainland in their final efforts to retain their holdings.',
          lang: 'en',
          cite: {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'The Lusignan and Venetian Eras', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/cyprus/6.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The Mamluks of Egypt, however, proved to be the decisive defeating factor, capturing Christian fortresses one after another as they moved along the eastern Mediterranean littoral toward Acre.',
          lang: 'en',
          cite: {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'The Lusignan and Venetian Eras', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/cyprus/6.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'For a century after the fall of Acre, Cyprus attained and held a position of influence and importance far beyond that which such a small kingdom would normally enjoy.',
          lang: 'en',
          cite: {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'The Lusignan and Venetian Eras', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/cyprus/6.htm' }
        },
        {
          id: 'q6',
          text: 'The fourteenth and fifteenth centuries were a "dark age" for Palestine as a result of Mamluk misrule and the spread of several epidemics.',
          lang: 'en',
          cite: { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/israel/6.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1291' },
            cites: [
              {
                source: 'loc-israel-country-study-1988',
                loc: { section: 'PALESTINE', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'The Crusaders were not completely evicted from Palestine, however, until 1291 when they were driven out of Acre.',
        lang: 'en',
        cite: { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/israel/6.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1291' },
            cites: [
              {
                source: 'loc-lebanon-country-study-1987',
                loc: { section: 'The Crusades', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'Among the conspicuous results of the Crusades, which ended with the fall of Acre in 1291, are the remains of many towers along the coast, ruins of castles on hills and mountain slopes, and numerous churches.',
        lang: 'en',
        cite: {
          source: 'loc-lebanon-country-study-1987',
          loc: { section: 'The Crusades', para: '2' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/lebanon/13.htm' }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/SiegeOfAcre1291.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:SiegeOfAcre1291.jpg',
    credit: { institution: 'Musée national du château de Versailles', creator: 'Dominique Papety' },
    license: { id: 'public-domain' }
  }
})
