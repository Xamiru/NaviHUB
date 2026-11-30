import { definePerson } from '../../schema'

export default definePerson({
  id: 'hasan-kuchak',
  names: [
    { text: 'Shaykh Hasan Kuchak', lang: 'en', role: 'primary' },
    {
      text: 'Ḥasan(-e) Kūček',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '10' }
        }
      ]
    },
    { text: 'شیخ حسن کوچک', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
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
  regions: ['iran'],
  roles: ['military', 'politician'],
  offices: [
    {
      title: 'Chobanid ruler',
      polity: 'polity:chobanids',
      start: {
        alts: [
          {
            value: { d: '1338', approx: true },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '10' }
              }
            ]
          }
        ]
      },
      end: {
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
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '10' }
        },
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '15' }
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
      person: 'person:malek-ashraf',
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
          text: 'During 738/1338 Shaikh Ḥasan(-e) Kūček, the nineteen-year-old son of Temürtāš, carried out the first of many deceptions that characterized his single-minded pursuit of power.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '10' }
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
          text: 'On the positive side, he was a successful military commander, and his building program in Tabrīz indicates that he did not overlook the need to project a constructive image of his government.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '16' }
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
          id: 'q3',
          text: 'The generally welcomed death of Ḥasan(-e) Kūček merely paved the way for the even more distasteful tyranny of his brother, Malek Ašraf.',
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
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q4',
          text: 'All sources agree on Ḥasan(-e) Kūček’s extraordinary powers of duplicity; his success in seizing and then retaining power in a period of unrestrained competition for the remains of the Il-khanid empire was based both on this deceitfulness and on his readiness to resort to violence, not least against his Chobanid cousins',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        },
        {
          id: 'q5',
          text: 'It may be suspected that Ḥasan(-e) Kūček, had he lived longer (he died at the age of twenty-five), might have created a strong and stable government capable of expansion.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '20' }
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
