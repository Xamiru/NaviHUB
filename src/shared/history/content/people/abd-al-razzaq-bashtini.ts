import { definePerson } from '../../schema'

export default definePerson({
  id: 'abd-al-razzaq-bashtini',
  names: [
    { text: 'Abd al-Razzaq Bashtini', lang: 'en', role: 'primary' },
    {
      text: 'ʿAbd-al-Razzāq',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
      ]
    },
    { text: 'عبدالرزاق باشتینی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  died: {
    alts: [
      {
        value: { d: '1338-06' },
        cites: [
          { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['revolutionary'],
  offices: [
    {
      title: 'Leader of the Sarbadars',
      polity: 'polity:sarbadars',
      start: {
        alts: [
          {
            value: { d: '1337-03', approx: true },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1338-06' },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
      ]
    }
  ],
  family: [
    {
      person: 'person:wajih-al-din-masud',
      rel: 'sibling',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ʿAbd-al-Razzāq, the first leader of the Sarbedārs, came from a wealthy family of pahlavān worthies.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'ʿAbd-al-Razzāq, an adventurer of little significance, was good at inciting riots but proved incapable of setting up a political program that could lead the Sarbedār movement to new triumphs.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q3',
          text: 'A scandal regarding immoral conduct of his provided a pretext for his brother, Wajih-al-Din Masʿud, to assassinate him in June 1338/Ḏu’l-qaʿda 738.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    }
  ]
})
