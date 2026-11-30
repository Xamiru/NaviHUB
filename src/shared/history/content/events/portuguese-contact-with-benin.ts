import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'portuguese-contact-with-benin',
  names: [
    { text: 'Portuguese contact with Benin', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1485' },
        cites: [
          {
            source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
            loc: {
              section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
              para: '84'
            }
          },
          {
            source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
            loc: {
              section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
              para: '85'
            }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Adam Simmons', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1485', approx: true },
        cites: [
          { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
        ],
        heldBy: [
          { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
        ]
      },
      {
        value: { d: '1481' },
        cites: [
          {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '2' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress, Federal Research Division' }
        ]
      },
      {
        value: { d: '1472' },
        cites: [
          {
            source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
            loc: {
              section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
              para: '84'
            }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'António Galvão' }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1486' },
        cites: [
          {
            source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
            loc: {
              section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
              para: '86'
            }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Adam Simmons', discipline: 'historian' }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa', 'europe'],
  prominence: 2,
  places: [
    {
      ref: 'place:benin-city',
      cites: [
        {
          source: 'loc-nigeria-country-study-1991',
          loc: { section: 'The Slave Trade', para: '2' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'portugal',
      name: 'Portugal',
      polity: 'polity:portuguese-empire',
      cites: [
        {
          source: 'loc-nigeria-country-study-1991',
          loc: { section: 'The Slave Trade', para: '2' }
        }
      ]
    },
    {
      key: 'benin',
      name: 'Benin',
      polity: 'polity:kingdom-of-benin',
      cites: [
        {
          source: 'loc-nigeria-country-study-1991',
          loc: { section: 'The Slave Trade', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'João Afonso Aveira',
      role: 'diplomat',
      side: 'portugal',
      cites: [
        {
          source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
          loc: {
            section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
            para: '85'
          }
        }
      ]
    },
    {
      ref: 'person:ozolua',
      role: 'head-of-state',
      side: 'benin',
      cites: [
        {
          source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
          loc: {
            section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
            para: '69'
          }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:atlantic-slave-trade',
      rel: 'related',
      cites: [
        {
          source: 'loc-nigeria-country-study-1991',
          loc: { section: 'The Slave Trade', para: '4' }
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
          text: 'By 1471 Portuguese ships had reconnoitered the West African coast south as far as the Niger Delta, although they did not know that it was the delta, and in 1481 emissaries from the king of Portugal visited the court of the oba of Benin.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        },
        {
          id: 'q2',
          text: 'For a time, Portugal and Benin maintained close relations.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        },
        {
          id: 'q3',
          text: 'Portuguese soldiers aided Benin in its wars; Portuguese even came to be spoken at the oba\'s court.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q4',
          text: 'A desire for glory and profit from trade, missionary zeal, and considerations of global strategy brought Portuguese navigators to the West African coast in the late fifteenth century.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '1' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q5',
          text: 'Gwatto, the port of Benin, became the depot to handle the peppers, ivory, and increasing numbers of slaves offered by the oba in exchange for coral beads; textile imports from India; European-manufactured articles, including tools and weapons; and manillas (brass and bronze bracelets that were used as currency and also were melted down for objets d\'art).',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        },
        {
          id: 'q6',
          text: 'Even following 1485, the feitoria (trading post) that was established by the Portuguese in Gwato, ‘the port of Benin’, was inconsistently occupied until it was closed in 1506–7, and appears to have been vacant for a period during the second half of the 1490s.',
          lang: 'en',
          cite: {
            source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
            loc: {
              section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
              para: '84'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/historical-journal/article/african-adoption-of-the-portuguese-crusade-during-the-fifteenth-and-sixteenth-centuries/AF453862570D4A97C125DA663230C856'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'Benin profited from its close ties with the Portuguese and exploited the firearms bought from them to tighten its hold on the lower Niger area.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '3' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        },
        {
          id: 'q8',
          text: 'Two factors checked the spread of Portuguese influence and the continued expansion of Benin, however. First, Portugal stopped buying pepper because of the availability of other spices in the Indian Ocean region.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'The Slave Trade', para: '3' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/7.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1485', approx: true },
            cites: [
              { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Benin was discovered by the Portuguese about the year 1485, and they carried on a brisk trade in slaves, who were taken to Elmina and sold to the natives of the Gold Coast.',
        lang: 'en',
        cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1486' },
            cites: [
              {
                source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
                loc: {
                  section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
                  para: '86'
                }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Following the first Benin embassy to Portugal in 1486, three more were sent in 1514, 1516, and 1540, but sustained close ties remained elusive.',
        lang: 'en',
        cite: {
          source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
          loc: {
            section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
            para: '86'
          }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://www.cambridge.org/core/journals/historical-journal/article/african-adoption-of-the-portuguese-crusade-during-the-fifteenth-and-sixteenth-centuries/AF453862570D4A97C125DA663230C856'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Plaque-_Two_Portuguese_Merchants_MET_DT6560.jpg/1280px-Plaque-_Two_Portuguese_Merchants_MET_DT6560.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Plaque-_Two_Portuguese_Merchants_MET_DT6560.jpg',
    credit: { institution: 'The Metropolitan Museum of Art' },
    license: { id: 'cc0' }
  }
})
