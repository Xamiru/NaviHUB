import { definePerson } from '../../schema'

export default definePerson({
  id: 'urban-ii',
  names: [
    { text: 'Urban II', lang: 'en', role: 'primary' },
    {
      text: 'Odo of Châtillon-sur-Marne',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'loc-name-authority-urban-ii', loc: { section: 'MARC fields 046 and 100' } }
      ]
    }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1042', approx: true },
        cites: [
          {
            source: 'loc-name-authority-urban-ii',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1099' },
        cites: [
          {
            source: 'loc-name-authority-urban-ii',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  regions: ['europe'],
  roles: ['cleric'],
  offices: [
    {
      title: 'Pope',
      end: {
        alts: [
          {
            value: { d: '1099' },
            cites: [
              {
                source: 'loc-name-authority-urban-ii',
                loc: { section: 'MARC fields 046 and 100' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } },
        { source: 'loc-name-authority-urban-ii', loc: { section: 'MARC fields 046 and 100' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Passages_d%27outremer_Fr5594%2C_fol._19r%2C_Concile_de_Clermont.jpg/1280px-Passages_d%27outremer_Fr5594%2C_fol._19r%2C_Concile_de_Clermont.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Passages_d%27outremer_Fr5594,_fol._19r,_Concile_de_Clermont.jpg',
    credit: { institution: 'Bibliothèque nationale de France', creator: 'Jean Colombe' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The First Crusade, summoned by Pope Urban II in 1095, was designed to aid the Byzantine emperor against the Saljuqs.',
          lang: 'en',
          cite: { source: 'iranica-jackson-crusades', loc: { section: 'CRUSADES', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/crusades'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Fixing the 15th of August 1096 as the time for the departure of the crusaders, and Constantinople as the general rendezvous, Urban returned from France to Italy.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
          }
        },
        {
          id: 'q3',
          text: 'Such were the forces set in movement by Urban II., when, after holding a synod at Piacenza (March, 1095), and receiving there fresh appeals from Alexius, he moved to Clermont, in the S.E. of France, and there on the 26th of November delivered the great speech which was followed by the First Crusade.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
          }
        }
      ]
    }
  ]
})
