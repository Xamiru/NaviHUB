import { definePerson } from '../../schema'

export default definePerson({
  id: 'saladin',
  names: [
    { text: 'Saladin', lang: 'en', role: 'primary' },
    {
      text: 'Salah ad Din',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-syria-country-study-1987',
          loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
        }
      ]
    },
    { text: 'صلاح الدين الأيوبي', lang: 'ar', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1137' },
        cites: [
          { source: 'loc-name-authority-saladin', loc: { section: 'MARC fields 046 and 100' } }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1193-03-04' },
        cites: [
          { source: 'loc-name-authority-saladin', loc: { section: 'MARC fields 046 and 100' } }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1192' },
        cites: [
          {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '7' }
          }
        ],
        heldBy: [
          {
            kind: 'organization',
            name: 'Library of Congress, Federal Research Division (Syria: A Country Study)'
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Sultan of Egypt and Syria',
      polity: 'polity:ayyubid-sultanate',
      end: {
        alts: [
          {
            value: { d: '1193-03-04' },
            cites: [
              {
                source: 'loc-name-authority-saladin',
                loc: { section: 'MARC fields 046 and 100' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'loc-syria-country-study-1987',
          loc: { section: 'Succeeding Caliphates and Kingdoms', para: '6' }
        },
        { source: 'loc-name-authority-saladin', loc: { section: 'MARC fields 046 and 100' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Saladin_portrait_%28imaginary%29%2C_by_Giovio_Paolo%2C_1483-1552%2C_published_1575.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Saladin_portrait_(imaginary),_by_Giovio_Paolo,_1483-1552,_published_1575.jpg',
    credit: { creator: 'Paolo Giovio' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Saladin, a Kurd, unified Syria and Egypt, a necessary preliminary, and after many setbacks, captured Mosul, Aleppo, and the string of cities from Edessa to Nasihin.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Saladin\'s behavior and complete control of his troops earned him the respect of all Jerusalemites and the epithet, "flower of Islamic chivalry."',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q3',
          text: 'During his lifetime, he created harmony among Muslims in the Middle East and gained a position of affection and honor among them that remains strong to the present, particularly in Syria.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    }
  ]
})
