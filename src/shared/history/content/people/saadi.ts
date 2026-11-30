import { definePerson } from '../../schema'

export default definePerson({
  id: 'saadi',
  names: [
    { text: 'Saadi', lang: 'en', role: 'primary' },
    {
      text: 'Saʿdi',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '2' } }
      ]
    },
    { text: 'سعدی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1209', approx: true },
        cites: [
          { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '4' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Paul E. Losensky', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1213', notAfter: '1218', approx: true },
        cites: [
          { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '4' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'ʿAbbās Eqbāl Āštiāni', discipline: 'historian' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1292-12-09' },
        cites: [
          { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '10' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Saʿid Nafisi', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1292-09-15', notAfter: '1292-10-02' },
        cites: [
          { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '10' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Dowlatšāh Samarqandi and Jāmi' }
        ]
      },
      {
        value: { d: '1291-11-25', notAfter: '1291-12-22' },
        cites: [
          { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '10' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Ḏabiḥ-Allāh Ṣafā', discipline: 'historian' }
        ]
      }
    ]
  },
  diedIn: {
    ref: 'place:shiraz',
    cites: [
      { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '10' } }
    ]
  },
  regions: ['iran'],
  roles: ['writer'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Kitab-i_Gulistan_bil-Turki.jpg/1280px-Kitab-i_Gulistan_bil-Turki.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Kitab-i_Gulistan_bil-Turki.jpg',
    credit: { institution: 'Leiden University Libraries' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'SAʿDI, Abu Moḥammad Mošarref-al-Din Moṣleḥ b. ʿAbd-Allāh b. Mošarref Širāzi, Persian poet and prose writer (b. Shiraz, ca. 1210; d. Shiraz, d. 1291 or 1292), widely recognized as one of the greatest masters of the classical literary tradition.',
          lang: 'en',
          cite: { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sadi-sirazi'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q2',
          text: 'The two most reliable dates in Saʿdi’s biography are the dates of the completion of his two best-known books, the Bustān and the Golestān.',
          lang: 'en',
          cite: { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sadi-sirazi'
          }
        },
        {
          id: 'q3',
          text: 'The Bustān was completed late in the year of 1257, after Saʿdi’s return to Shiraz following an extended absence.',
          lang: 'en',
          cite: { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sadi-sirazi'
          }
        },
        {
          id: 'q4',
          text: 'The Golestān was completed a year later in 1258.',
          lang: 'en',
          cite: { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sadi-sirazi'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q5',
          text: 'When Saʿdi returned to Shiraz around 1257 after some 30 years of travel, he was apparently already a famous and highly respected poet, a fame that must have been based on the wide circulation of his masterful ghazals.',
          lang: 'en',
          cite: { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sadi-sirazi'
          }
        },
        {
          id: 'q6',
          text: 'Saʿdi cannot have welcomed the imposition of direct Mongol rule.',
          lang: 'en',
          cite: { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sadi-sirazi'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q7',
          text: 'In a detailed review of the evidence, Nafisi concludes that Saʿdi died on 27 Ḏu’l-ḥejja 691/9 December 1292.',
          lang: 'en',
          cite: { source: 'iranica-losensky-sadi', loc: { section: 'SAʿDI', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sadi-sirazi'
          }
        }
      ]
    }
  ]
})
