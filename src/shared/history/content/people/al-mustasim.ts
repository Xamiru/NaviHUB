import { definePerson } from '../../schema'

export default definePerson({
  id: 'al-mustasim',
  names: [
    { text: 'Al-Mustasim', lang: 'en', role: 'primary' },
    {
      text: 'al-Mostaʿṣem',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
        }
      ]
    },
    { text: 'المستعصم بالله', lang: 'ar', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1212', approx: true },
        cites: [
          {
            source: 'loc-name-authority-mustasim-billah',
            loc: { section: 'Mustaʻṣim Billāh, Caliph, approximately 1212-1258' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1258-02-20' },
        cites: [
          {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '10' }
          }
        ]
      }
    ]
  },
  regions: ['mena', 'iran'],
  roles: ['monarch', 'head-of-state'],
  offices: [
    {
      title: 'Abbasid caliph',
      polity: 'polity:abbasid-caliphate',
      start: {
        alts: [
          {
            value: { d: '1242' },
            cites: [
              {
                source: 'iranica-lane-tusi-nasir-al-din-biography',
                loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '12' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1258-02-20' },
            cites: [
              {
                source: 'iranica-lane-tusi-nasir-al-din-biography',
                loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '10' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '12' }
        },
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '10' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Caliph_al-Musta%27%E1%B9%A3im_%28detail%29._Folio_89v_%28British_Library%2C_Or_2780%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Caliph_al-Musta%27%E1%B9%A3im_(detail)._Folio_89v_(British_Library,_Or_2780).jpg',
    credit: { institution: 'British Library' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The caliph was executed, together with most of his family.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        }
      ]
    }
  ]
})
