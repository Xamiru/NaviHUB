import { definePerson } from '../../schema'

export default definePerson({
  id: 'william-the-conqueror',
  names: [
    { text: 'William the Conqueror', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1027' },
        cites: [
          {
            source: 'loc-name-authority-william-i-of-england',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1028' },
        cites: [
          {
            source: 'loc-name-authority-william-i-of-england',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1087' },
        cites: [
          {
            source: 'loc-name-authority-william-i-of-england',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  regions: ['europe'],
  roles: ['monarch'],
  offices: [
    {
      title: 'King of England',
      polity: 'polity:kingdom-of-england',
      start: {
        alts: [
          {
            value: { d: '1066-12-25' },
            cites: [
              {
                source: 'tna-education-what-does-domesday-book-tell-us',
                loc: { section: 'Background information' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1087' },
            cites: [
              {
                source: 'loc-name-authority-william-i-of-england',
                loc: { section: 'MARC fields 046 and 100' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
        },
        {
          source: 'loc-name-authority-william-i-of-england',
          loc: { section: 'MARC fields 046 and 100' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Bayeux_Tapestry_scene23_Harold_oath_William.jpg/1280px-Bayeux_Tapestry_scene23_Harold_oath_William.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_scene23_Harold_oath_William.jpg',
    credit: {
      institution: 'Bayeux Tapestry (Musée de la Tapisserie de Bayeux)',
      creator: 'Myrabella (photograph)'
    },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'William, Duke of Normandy was crowned King of England on Christmas Day 1066.',
          lang: 'en',
          cite: {
            source: 'tna-education-what-does-domesday-book-tell-us',
            loc: { section: 'Background information' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/domesday-book/'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'William took all the land and important jobs in the Government and Church away from the Saxons and divided it up amongst his Norman friends.',
          lang: 'en',
          cite: {
            source: 'tna-education-what-does-domesday-book-tell-us',
            loc: { section: 'Background information' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/domesday-book/'
          }
        },
        {
          id: 'q3',
          text: 'Official government inspectors were sent around the country to gather information.',
          lang: 'en',
          cite: {
            source: 'tna-education-what-does-domesday-book-tell-us',
            loc: { section: 'Background information' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/domesday-book/'
          }
        },
        {
          id: 'q4',
          text: 'Domesday Book describes almost all of England and more than 13,000 places are mentioned in it.',
          lang: 'en',
          cite: {
            source: 'tna-education-what-does-domesday-book-tell-us',
            loc: { section: 'Background information' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/domesday-book/'
          }
        }
      ]
    }
  ]
})
