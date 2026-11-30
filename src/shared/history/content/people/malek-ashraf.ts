import { definePerson } from '../../schema'

export default definePerson({
  id: 'malek-ashraf',
  names: [
    { text: 'Malek Ashraf', lang: 'en', role: 'primary' },
    {
      text: 'Malek Ašraf',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    },
    { text: 'ملک اشرف', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1357' },
        cites: [
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '1' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Charles Melville', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1356' },
        cites: [
          {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '16' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['military', 'politician'],
  offices: [
    {
      title: 'Chobanid ruler',
      polity: 'polity:chobanids',
      start: {
        alts: [
          {
            value: { d: '1343-12-15' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '15' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1357' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '1' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Charles Melville', discipline: 'historian' }
            ]
          },
          {
            value: { d: '1356' },
            cites: [
              {
                source: 'iranica-limbert-inju-dynasty',
                loc: { section: 'INJU DYNASTY', para: '16' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '17' }
        },
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    }
  ],
  family: [
    {
      person: 'person:temurtash',
      rel: 'parent',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '6' }
        }
      ]
    },
    {
      person: 'person:hasan-kuchak',
      rel: 'sibling',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '13' }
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
          text: 'Temürtāš’s sons included Shaikh Ḥasan(-e) Kūček, Malek Ašraf, Malek Aštar, and Meṣr Malek. It was the first two who seized and held onto power after the death of Abū Saʿīd.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The elimination of his uncles left Malek Ašraf in sole possession of the Chobanid legacy.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        },
        {
          id: 'q3',
          text: 'Malek Ašraf’s aspirations in Fārs were also disappointed.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q4',
          text: 'As his reign progressed, Malek Ašraf seems to have gone mad, in a manner reminiscent of Nāder Shah Afšār in the 12th/18th century.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        },
        {
          id: 'q5',
          text: 'Malek Ašraf fled with his ill-gotten treasures, which benefited only his conqueror (Šajarat al-atrāk, p. 233): He was captured and hanged in Tabrīz amid scenes of great popular rejoicing.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    }
  ]
})
