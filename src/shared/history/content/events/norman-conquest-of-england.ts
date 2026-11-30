import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'norman-conquest-of-england',
  names: [
    { text: 'Norman Conquest of England', lang: 'en', role: 'primary' },
    {
      text: 'Norman Conquest',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1066-01-05' },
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
  regions: ['europe'],
  prominence: 1,
  places: [
    {
      ref: 'place:hastings',
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-england',
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'normans',
      name: 'The Norman army under William, Duke of Normandy',
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
        }
      ]
    },
    {
      key: 'english',
      name: 'The English army under King Harold',
      polity: 'polity:kingdom-of-england',
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:william-the-conqueror',
      role: 'leader',
      side: 'normans',
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
        }
      ]
    },
    {
      name: 'Harold Godwin',
      role: 'head-of-state',
      side: 'english',
      cites: [
        {
          source: 'tna-education-what-does-domesday-book-tell-us',
          loc: { section: 'Background information' }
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
          text: 'On 5 January 1066, Edward the Confessor, the King of England, died. Harold Godwin was crowned King of England. Two other men claimed that the throne belonged to them: Harold Hardrada, King of Norway; the other was William Duke of Normandy.',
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
          id: 'q2',
          text: 'Harold Hardrada invaded the north of England but the King managed to defeat his army.',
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
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'Most of the land originally owned by 2000 Saxons belonged to 200 Norman barons in 1086, showing just how powerful the Norman lords had become!',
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
          text: 'In spite of these omissions, the survey gives a wealth of information, as well as highlighting that a lot of property had been destroyed by William’s invasion in 1066.',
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
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1066-10-14' },
            cites: [
              {
                source: 'tna-education-what-does-domesday-book-tell-us',
                loc: { section: 'Background information' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'On 14 October 1066, the English and Norman armies clashed in a battle just outside Hastings, in which Harold died – legend has it that King Harold was shot in the eye by an arrow!',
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
    },
    {
      date: {
        alts: [
          {
            value: { d: '1085' },
            cites: [
              {
                source: 'tna-education-what-does-domesday-book-tell-us',
                loc: { section: 'Background information' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'By 1085, William had a shortage of money and also many Normans had begun to disagree amongst themselves over the land they had been given as a reward for helping conquer England. William wanted to settle these disputes once and for all. Thus William decided to order a survey.',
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
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Bayeux_Tapestry_scene57_Harold_death.jpg/1280px-Bayeux_Tapestry_scene57_Harold_death.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_scene57_Harold_death.jpg',
    credit: {
      institution: 'Bayeux Tapestry (Musée de la Tapisserie de Bayeux)',
      creator: 'Myrabella (photograph)'
    },
    license: { id: 'public-domain' }
  }
})
