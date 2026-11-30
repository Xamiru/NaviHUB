import { definePerson } from '../../schema'

export default definePerson({
  id: 'ozolua',
  names: [
    { text: 'Ozolua', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  died: {
    alts: [
      {
        value: { d: '1516', approx: true },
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
  regions: ['subsaharan-africa'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Oba of Benin',
      polity: 'polity:kingdom-of-benin',
      start: {
        alts: [
          {
            value: { d: '1481', approx: true },
            cites: [
              {
                source: 'artic-benin-warrior',
                loc: { section: 'The Warrior Obas', para: '1' }
              },
              {
                source: 'maa-cambridge-kingdom-of-benin',
                loc: { section: 'Kingdom of Benin', para: '9' }
              },
              {
                source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
                loc: {
                  section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
                  para: '69'
                }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1504' },
            cites: [
              {
                source: 'maa-cambridge-kingdom-of-benin',
                loc: { section: 'Kingdom of Benin', para: '9' }
              }
            ],
            heldBy: [
              {
                kind: 'organization',
                name: 'Museum of Archaeology and Anthropology, University of Cambridge'
              }
            ]
          },
          {
            value: { d: '1516', approx: true },
            cites: [
              {
                source: 'simmons-2021-african-adoption-of-the-portuguese-crusade',
                loc: {
                  section: 'The African Adoption of the Portuguese Crusade during the Fifteenth and Sixteenth Centuries',
                  para: '69'
                }
              },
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
      cites: [
        { source: 'artic-benin-warrior', loc: { section: 'The Warrior Obas', para: '1' } },
        {
          source: 'maa-cambridge-kingdom-of-benin',
          loc: { section: 'Kingdom of Benin', para: '9' }
        },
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
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Oba_Ozolua_-_MCN_4185.jpg/1280px-Oba_Ozolua_-_MCN_4185.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Oba_Ozolua_-_MCN_4185.jpg',
    credit: { institution: 'Musee des Civilisations Noires, Dakar', creator: 'GuillaumeG' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Recognizing the potential of the Portuguese as a source of political clout, Oba Ozolua arranged to have a Portuguese tutor for his son Esigie.',
          lang: 'en',
          cite: { source: 'artic-benin-warrior', loc: { section: 'The Warrior Obas', para: '1' } },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/warrior/' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Oba Ozolua (Ezuola) – (Reign: c.1481 - 1504) Best known for establishing stable trade relations with the Portuguese and consolidating the works of Oba Ewuare.',
          lang: 'en',
          cite: {
            source: 'maa-cambridge-kingdom-of-benin',
            loc: { section: 'Kingdom of Benin', para: '9' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://maa.cam.ac.uk/node/1872' }
        },
        {
          id: 'q3',
          text: 'In c. 1516 Ozolua was killed in battle and was succeeded by his son, Ọba Esigie (r. c. 1516–50), whose reign was once again characterized by conflict, according to local tradition.',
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
      ]
    }
  ]
})
