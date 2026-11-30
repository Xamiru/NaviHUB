import { definePeriod } from '../../schema'

export default definePeriod({
  id: 'reign-of-ewuare',
  names: [
    { text: 'Reign of Ewuare', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  periodType: 'reign',
  start: {
    alts: [
      {
        value: { d: '1440', approx: true },
        cites: [
          {
            source: 'artic-benin-oba',
            loc: { section: 'Oba Ewuare and the Portuguese', para: '1' }
          },
          {
            source: 'maa-cambridge-kingdom-of-benin',
            loc: { section: 'Kingdom of Benin', para: '8' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1473' },
        cites: [
          {
            source: 'maa-cambridge-kingdom-of-benin',
            loc: { section: 'Kingdom of Benin', para: '8' }
          }
        ],
        heldBy: [
          {
            kind: 'organization',
            name: 'Museum of Archaeology and Anthropology, University of Cambridge'
          }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa'],
  prominence: 2,
  parent: 'polity:kingdom-of-benin',
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Benin’s status as a regional powerhouse coalesced in the 15th century under the leadership of Oba Ewuare (enthroned c. 1440).',
          lang: 'en',
          cite: {
            source: 'artic-benin-oba',
            loc: { section: 'Oba Ewuare and the Portuguese', para: '1' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/oba/' }
        },
        {
          id: 'q2',
          text: 'Oba Ewuare – (Reign: 1440-1473) Rebuilt much of Benin and expanded the territory and kingdom structures.',
          lang: 'en',
          cite: {
            source: 'maa-cambridge-kingdom-of-benin',
            loc: { section: 'Kingdom of Benin', para: '8' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://maa.cam.ac.uk/node/1872' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'Ewuare is credited with many innovations that defined and gave structure to Benin kingship, including improvements to the royal capital, Benin City, the establishment of the three associations of palace chiefs, and the creation of an annual cycle of royal rituals to protect and renew the kingdom.',
          lang: 'en',
          cite: {
            source: 'artic-benin-oba',
            loc: { section: 'Oba Ewuare and the Portuguese', para: '1' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/oba/' }
        },
        {
          id: 'q4',
          text: 'Regarding religion, Oba Ewuare brought in several new religious cults (Ake, Oza, and Okhwahe) and founded new shrines and festivals.',
          lang: 'en',
          cite: {
            source: 'maa-cambridge-kingdom-of-benin',
            loc: { section: 'Kingdom of Benin', para: '8' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://maa.cam.ac.uk/node/1872' }
        }
      ]
    }
  ]
})
