import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'restoration-of-the-oba-of-benin',
  names: [
    { text: 'Restoration of the Oba of Benin', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1914' },
        cites: [
          {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
          }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa'],
  prominence: 2,
  places: [
    {
      ref: 'place:benin-city',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-benin',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:british-empire',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:eweka-ii',
      role: 'head-of-state',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:british-punitive-expedition-to-benin-1897', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Oba Ovonramwen died in exile in 1914, the same year that his son returned to Benin City and was crowned Oba Eweka II. Benin’s monarchy was thus restored, though its power was greatly curtailed.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Cognizant of the Oba’s power and authority, British colonizers recommended the cooptation of his office, albeit tokenized, to administer the coercive colonial policy of indirect rule.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '68'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'Oba Eweka II and Oba Akenzua II (enthroned 1933) used the arts strategically in their efforts to reinvent the kingdom. They commissioned works to replace those that were taken in 1897 and reinstated some royal rituals, while reconsidering their roles within a modern context.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1938' },
            cites: [
              {
                source: 'artic-benin-conquest',
                loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '7' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q4',
        text: 'In 1938, in a gesture of great significance to the Edo people, the British returned pieces of Oba Ovonramwen’s coral regalia to his grandson Oba Akenzua II, thus restoring some of the sacred force of his ancestors.',
        lang: 'en',
        cite: {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '7' }
        },
        provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
      }
    }
  ]
})
