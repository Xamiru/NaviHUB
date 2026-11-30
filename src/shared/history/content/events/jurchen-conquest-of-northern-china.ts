import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'jurchen-conquest-of-northern-china',
  names: [
    { text: 'Jurchen Conquest of Northern China', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1115' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Kitan and Jurchen', para: '5' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1127' },
        cites: [
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:kaifeng',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:jurchen-jin',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Kitan and Jurchen', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:northern-song',
      cites: [
        {
          source: 'loc-china-country-study-1987',
          loc: { section: 'Restoration of Empire', para: '3' }
        }
      ]
    },
    {
      ref: 'polity:southern-song',
      cites: [
        {
          source: 'loc-china-country-study-1987',
          loc: { section: 'Restoration of Empire', para: '3' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'jurchens',
      name: 'The Jurchen',
      polity: 'polity:jurchen-jin',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Kitan and Jurchen', para: '5' }
        }
      ]
    },
    {
      key: 'song',
      name: 'The Song court',
      polity: 'polity:northern-song',
      cites: [
        {
          source: 'loc-china-country-study-1987',
          loc: { section: 'Restoration of Empire', para: '3' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:mongol-conquest-of-the-jin',
      rel: 'led-to',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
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
          text: 'A Tungusic people, the Jurchen, ancestors of the Manchu, formed an alliance with the Song and reduced the Kitan Empire to vassal status in a seven-year war (1115-1122).',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Kitan and Jurchen', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mongolia/9.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In the eleventh century, the Kitan completed the conquest of China north of the Huang He.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Kitan and Jurchen', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mongolia/9.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'The Song period divides into two phases: Northern Song (960-1127) and Southern Song (1127-1279). The division was caused by the forced abandonment of north China in 1127 by the Song court, which could not push back the nomadic invaders.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/china/9.htm' }
        },
        {
          id: 'q4',
          text: 'The Jurchen turned their attention to the Mongols who, in 1139 and in 1147, warded them off.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Kitan and Jurchen', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mongolia/9.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1124' },
            cites: [
              {
                source: 'iranica-vasary-qara-ketay',
                loc: { section: 'QARĀ ḴEṬĀY', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'After more than 150 years, the rule of the Qitan Liao dynasty came to an end in northern China in 1124, owing to the attack of new nomadic conquerors, the Jurchens, who sprang forth, as earlier the Qitans themselves did, from the territory of modern Manchuria, and who, as the Jin dynasty, would rule north China for the following century.',
        lang: 'en',
        cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '3' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/qara-ketay'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1125' },
            cites: [
              {
                source: 'iranica-vasary-qara-ketay',
                loc: { section: 'QARĀ ḴEṬĀY', para: '7' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'In the meantime, in 1125 the Liao dynasty fell for good, and the Jurchens captured the last Liao emperor, Tianzou.',
        lang: 'en',
        cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '7' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/qara-ketay'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Jurchen_Jin_Circuits.png',
    page: 'https://commons.wikimedia.org/wiki/File:Jurchen_Jin_Circuits.png',
    credit: { creator: 'SY' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
