import { definePerson } from '../../schema'

export default definePerson({
  id: 'eweka-ii',
  names: [
    { text: 'Eweka II', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  regions: ['subsaharan-africa'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Oba of Benin',
      polity: 'polity:kingdom-of-benin',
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
      cites: [
        {
          source: 'artic-benin-conquest',
          loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Eweka_II%2C_Oba_of_Benin_%28r.1914-1933%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Eweka_II,_Oba_of_Benin_(r.1914-1933).jpg',
    credit: { institution: 'The Metropolitan Museum of Art (exhibition page)' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Among Eweka II’s first acts was the establishment of an altar dedicated to his father, Oba Ovonramwen. He also erected a single collective altar dedicated to all the obas that had reigned before him.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        }
      ]
    }
  ]
})
