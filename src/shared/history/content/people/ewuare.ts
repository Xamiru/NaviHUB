import { definePerson } from '../../schema'

export default definePerson({
  id: 'ewuare',
  names: [
    { text: 'Ewuare', lang: 'en', role: 'primary' }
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
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In Edo oral history, Ewuare is credited with obtaining the royal garments of coral (ivie ebo) and red flannel cloth (ododo) that were among the new luxury goods imported to Benin.',
          lang: 'en',
          cite: {
            source: 'artic-benin-oba',
            loc: { section: 'Oba Ewuare and the Portuguese', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/oba/' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'According to legend, Ewuare traveled to the palace of Olokun, the god of the waters and prosperity, and stole the deity’s spiritually charged coral garments.',
          lang: 'en',
          cite: {
            source: 'artic-benin-oba',
            loc: { section: 'Oba Ewuare and the Portuguese', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/oba/' }
        }
      ]
    }
  ]
})
