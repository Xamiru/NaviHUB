import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'british-punitive-expedition-to-benin-1897',
  names: [
    { text: 'British Punitive Expedition to Benin', lang: 'en', role: 'primary' },
    {
      text: 'Benin Punitive Expedition',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
          loc: { section: 'University to return Benin bronze', para: '18' }
        }
      ]
    }
  ],
  researched: '2026-10-19',
  type: 'expedition',
  start: {
    alts: [
      {
        value: { d: '1897-02-18' },
        cites: [
          {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'The Art Institute of Chicago' }
        ]
      },
      {
        value: { d: '1897-02-17' },
        cites: [
          { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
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
        value: { d: '1897-02-22' },
        cites: [
          { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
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
  sides: [
    {
      key: 'british',
      name: 'British military force',
      polity: 'polity:british-empire',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
        }
      ]
    },
    {
      key: 'edo',
      name: 'Edo',
      polity: 'polity:kingdom-of-benin',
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
      name: 'Harry Rawson',
      role: 'commander',
      side: 'british',
      cites: [
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    },
    {
      name: 'Ralph Moor',
      role: 'participant',
      side: 'british',
      cites: [
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    },
    {
      ref: 'person:ovonramwen',
      role: 'head-of-state',
      side: 'edo',
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
        }
      ]
    }
  ],
  figures: [
    {
      key: 'combatants',
      side: 'british',
      value: {
        alts: [
          {
            value: { min: 1200 },
            cites: [
              { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
            ]
          }
        ]
      }
    }
  ],
  related: [
    {
      ref: 'event:benin-massacre-of-1897',
      rel: 'response-to',
      cites: [
        {
          source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
          loc: {
            section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
            para: '64'
          }
        }
      ]
    },
    { ref: 'event:restoration-of-the-oba-of-benin', rel: 'followed-by' },
    {
      ref: 'event:return-of-the-benin-bronzes',
      rel: 'related',
      cites: [
        {
          source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
          loc: { section: 'Legacy of Slavery Working Party recommendations', para: '6' }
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
          text: 'Thousands of metal and ivory sculptures and carvings were looted by British forces in 1897 during the destruction of Benin City in present-day Nigeria by a British military expedition.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
          }
        }
      ]
    },
    {
      kind: 'causes',
      quotes: [
        {
          id: 'q2',
          text: 'In the 19th century, disputes over trade led to strain between Benin and its chief trading partner, Great Britain. This escalated as the European powers moved to divide Africa into colonial territories.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        },
        {
          id: 'q3',
          text: 'For instance, repeatedly disparaging the Oba as a “Ju-Ju” priest-king whose only power consisted of the superstitious fear inspired by his “fetish” reputation, Phillips plotted to depose him because he “effectually blocked the way to all progress in that part of the Protectorate.”',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '67'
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
          id: 'q4',
          text: 'Objects within the royal palaces were now the spoils of war, many of which were sold to defray the costs of the invasion. Others were shared among members of the expeditionary force. Still others left Benin in the confusion that followed the devastation of the kingdom.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '3' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        },
        {
          id: 'q5',
          text: 'A recent review of collections included research into its provenance confirming that it was one of the so-called ‘bronzes’, acquired in immoral circumstances during the Benin Punitive Expedition in which the royal palace of the Oba was burned and looted.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-10-27-ceremony-to-complete-return-of-benin-bronze',
            loc: { section: 'Ceremony to complete the return of Benin Bronze', para: '13' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://www.abdn.ac.uk/news/15479/' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1897-02-17' },
            cites: [
              { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
            ],
            heldBy: [
              { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
            ]
          },
          {
            value: { d: '1897-02-18' },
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
        id: 'q6',
        text: 'On the 17th of February Benin was occupied after considerable fighting.',
        lang: 'en',
        cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Interior_of_Oba%27s_compound_burnt_during_siege_of_Benin_City%2C_1897.jpg/1280px-Interior_of_Oba%27s_compound_burnt_during_siege_of_Benin_City%2C_1897.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Interior_of_Oba%27s_compound_burnt_during_siege_of_Benin_City,_1897.jpg',
    credit: {
      institution: 'De Montfort University Colonial Photographs',
      creator: 'Reginald Kerr Granville'
    },
    license: { id: 'public-domain' }
  }
})
