import { definePerson } from '../../schema'

export default definePerson({
  id: 'ovonramwen',
  names: [
    { text: 'Ovonramwen', lang: 'en', role: 'primary' },
    {
      text: 'Ovonramwen Nogbaisi',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
          loc: { section: 'University to return Benin bronze', para: '18' }
        }
      ]
    },
    {
      text: 'Overami',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    }
  ],
  researched: '2026-10-19',
  died: {
    alts: [
      {
        value: { d: '1914' },
        cites: [
          {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
          },
          {
            source: 'loc-name-authority-ovonramwen',
            loc: { section: 'MARC field 046: death date' }
          }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Oba of Benin',
      polity: 'polity:kingdom-of-benin',
      start: {
        alts: [
          {
            value: { d: '1888', approx: true },
            cites: [
              {
                source: 'artic-benin-conquest',
                loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1897-09' },
            cites: [
              { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '1' }
        },
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Ovonramwen_Nogbaisi_with_his_two_wives_in_Calabar%2C_c1912.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Ovonramwen_Nogbaisi_with_his_two_wives_in_Calabar,_c1912.jpg',
    credit: { institution: 'Amie Jane Leavitt, Discovering the Kingdom of Benin (2013)' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The royal palace was burned and looted, and the Oba, Ovonramwen Nogbaisi, exiled.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '18' }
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
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The outstanding reach of the Oba’s influence and dominance was confirmed by British allegations about the stronghold that had to be destroyed to penetrate the region.',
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
      kind: 'later-life',
      quotes: [
        {
          id: 'q3',
          text: 'In quick order, a large British military force—deemed the Punitive Expedition—was assembled, and on February 18, they arrived in Benin City under orders to invade and conquer it. In time they captured Oba Ovonramwen and sent him into exile to Calabar, a town east of Benin.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        }
      ]
    }
  ]
})
