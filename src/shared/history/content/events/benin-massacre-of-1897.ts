import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'benin-massacre-of-1897',
  names: [
    { text: 'Benin Massacre of 1897', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  type: 'massacre',
  start: {
    alts: [
      {
        value: { d: '1897-01-04' },
        cites: [
          {
            source: 'boisragon-1897-the-benin-massacre',
            loc: { section: 'The Benin Massacre', para: '1015' }
          }
        ],
        heldBy: [
          { kind: 'participant', name: 'Alan Boisragon' }
        ]
      },
      {
        value: { d: '1897-01-12' },
        cites: [
          {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
          },
          {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'The Art Institute of Chicago' }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa'],
  prominence: 1,
  places: [
    {
      ref: 'place:benin-city',
      cites: [
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-benin',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'british',
      name: 'British delegation',
      polity: 'polity:british-empire',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
        }
      ]
    },
    {
      key: 'edo',
      name: 'Edo force',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'James Phillips',
      role: 'victim',
      side: 'british',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
        }
      ]
    },
    {
      name: 'Alan Boisragon',
      role: 'witness',
      side: 'british',
      cites: [
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    },
    {
      name: 'R. F. Locke',
      role: 'witness',
      side: 'british',
      cites: [
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    }
  ],
  figures: [
    {
      key: 'deaths',
      side: 'british',
      value: {
        alts: [
          {
            value: { min: 124 },
            cites: [
              {
                source: 'lunden-2024-distorting-history-in-the-restitution-debate',
                loc: {
                  section: 'Distorting history in the restitution debate. Dan Hicks’s The Brutish Museums and fact and fiction in Benin historiography',
                  para: '169'
                }
              }
            ],
            heldBy: [
              { kind: 'participant', name: 'Ralph Moor' }
            ]
          }
        ]
      }
    }
  ],
  related: [
    {
      ref: 'event:british-punitive-expedition-to-benin-1897',
      rel: 'led-to',
      cites: [
        {
          source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
          loc: {
            section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
            para: '64'
          }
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
          text: 'A delegation of nine white men set off with 250 African bearers accompanying them. Although the Oba does not appear to have been directly involved in ordering hostilities, his surrounding sub-chiefs ambushed the expedition, killing seven of the nine envoys and most of the bearers and provoking the punitive military expedition in 1897.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '30'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        }
      ]
    },
    {
      kind: 'causes',
      quotes: [
        {
          id: 'q2',
          text: 'The situation culminated in 1897, when a large delegation led by Britain’s Acting Consul-General in the region, James Phillips, set off for Benin City despite requests from Oba Ovonramwen (enthroned c. 1888) to postpone their visit.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        },
        {
          id: 'q3',
          text: 'Phillips had persisted in starting for Benin despite the repeated request of the king that he should delay his visit until he (the king) had finished the celebration of the annual “customs.”',
          lang: 'en',
          cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
          }
        }
      ]
    },
    {
      kind: 'casualties',
      quotes: [
        {
          id: 'q4',
          text: 'According to a dispatch from Consul-General Ralph Moor to the Foreign Office, out of the 222 natives in Phillips’s expedition, 124 were killed.',
          lang: 'en',
          cite: {
            source: 'lunden-2024-distorting-history-in-the-restitution-debate',
            loc: {
              section: 'Distorting history in the restitution debate. Dan Hicks’s The Brutish Museums and fact and fiction in Benin historiography',
              para: '169'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/international-journal-of-cultural-property/article/distorting-history-in-the-restitution-debate-dan-hickss-the-brutish-museums-and-fact-and-fiction-in-benin-historiography/A4FB2790941499DCA15795835A8737DA'
          }
        },
        {
          id: 'q5',
          text: 'Two Europeans, Captain Alan Boisragon and R. F. Locke, alone escaped.',
          lang: 'en',
          cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
          }
        }
      ]
    },
    {
      kind: 'aftermath',
      quotes: [
        {
          id: 'q6',
          text: 'On 16 January 1897, the imperial government ordered a manifestly disproportionate punitive expedition “to rescue any surviving members of the party attacked … and to take the City of Benin, & if possible the King himself, and to arrange for the occupation of the town.”',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '64'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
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
            value: { d: '1897-01-04' },
            cites: [
              {
                source: 'boisragon-1897-the-benin-massacre',
                loc: { section: 'The Benin Massacre', para: '1015' }
              }
            ],
            heldBy: [
              { kind: 'participant', name: 'Alan Boisragon' }
            ]
          },
          {
            value: { d: '1897-01-12' },
            cites: [
              {
                source: 'artic-benin-conquest',
                loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
              }
            ],
            heldBy: [
              { kind: 'organization', name: 'The Art Institute of Chicago' }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'In January 1897 J. R. Phillips, acting consul-general, and eight Europeans were brutally massacred on the road from Gwato to Benin city, whilst on a mission to the king.',
        lang: 'en',
        cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
        }
      }
    }
  ]
})
