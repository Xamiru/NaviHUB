import { definePerson } from '../../schema'

export default definePerson({
  id: 'esigie',
  names: [
    { text: 'Esigie', lang: 'en', role: 'primary' }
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
            value: { d: '1504', approx: true },
            cites: [
              {
                source: 'artic-benin-warrior',
                loc: { section: 'The Warrior Obas', para: '1' }
              },
              {
                source: 'maa-cambridge-kingdom-of-benin',
                loc: { section: 'Kingdom of Benin', para: '10' }
              }
            ],
            heldBy: [
              { kind: 'organization', name: 'The Art Institute of Chicago' }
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
      end: {
        alts: [
          {
            value: { d: '1550', approx: true },
            cites: [
              {
                source: 'maa-cambridge-kingdom-of-benin',
                loc: { section: 'Kingdom of Benin', para: '10' }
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
      cites: [
        { source: 'artic-benin-warrior', loc: { section: 'The Warrior Obas', para: '1' } },
        {
          source: 'maa-cambridge-kingdom-of-benin',
          loc: { section: 'Kingdom of Benin', para: '10' }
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
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Oba Esigie - (Reign: 1504-1550) Known for establishing diplomatic ties with the Portuguese, sending ambassadors abroad and establishing a school in Edo for teaching the reading and writing of Portuguese in the Kingdom of Benin.',
          lang: 'en',
          cite: {
            source: 'maa-cambridge-kingdom-of-benin',
            loc: { section: 'Kingdom of Benin', para: '10' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://maa.cam.ac.uk/node/1872' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'After he became oba, Esigie invited Portuguese merchants and missionaries into the daily life of Benin while regulating their commerce through a guild of commissioned traders.',
          lang: 'en',
          cite: { source: 'artic-benin-warrior', loc: { section: 'The Warrior Obas', para: '1' } },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/warrior/' }
        },
        {
          id: 'q3',
          text: 'Oba Esigie had another alliance that proved invaluable to him. His mother, Idia, used her deep knowledge of the occult to create protective and strengthening medicines for his soldiers and actively commanded her own army in battle.',
          lang: 'en',
          cite: { source: 'artic-benin-warrior', loc: { section: 'The Warrior Obas', para: '2' } },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/warrior/' }
        },
        {
          id: 'q4',
          text: 'Esigie was also a prolific patron of the arts. Under his rule, brass casting flourished, with casters achieving a highly refined style of naturalized idealism. Esigie was also the first oba to commission palace plaques, a new format with which Benin’s artists could honor ancestors, document exploits, and portray court life.',
          lang: 'en',
          cite: { source: 'artic-benin-warrior', loc: { section: 'The Warrior Obas', para: '3' } },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/warrior/' }
        }
      ]
    }
  ]
})
