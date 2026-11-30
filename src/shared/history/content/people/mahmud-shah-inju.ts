import { definePerson } from '../../schema'

export default definePerson({
  id: 'mahmud-shah-inju',
  names: [
    { text: 'Mahmud Shah Inju', lang: 'en', role: 'primary' },
    {
      text: 'Šaraf-al-Din Maḥmud',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '2' } }
      ]
    },
    { text: 'محمود شاه اینجو', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  regions: ['iran'],
  roles: ['politician'],
  offices: [
    {
      title: 'Governor of Fars',
      polity: 'polity:injuids',
      start: {
        alts: [
          {
            value: { d: '1325', approx: true },
            cites: [
              {
                source: 'iranica-limbert-inju-dynasty',
                loc: { section: 'INJU DYNASTY', para: '2' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1334' },
            cites: [
              {
                source: 'iranica-limbert-inju-dynasty',
                loc: { section: 'INJU DYNASTY', para: '3' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '2' } },
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '3' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Šaraf-al-Din accumulated a vast personal fortune, and soon gained political and financial control of southern Persia. He remained at the Mongol court at Solṭāniya, where he received the title Maḥmud Inju Šāh and put three of his sons, Jalāl-al-Din Masʿud Šāh, Ḡiāṯ-al-Din Kayḵosrow, and Šams-al-Din Moḥammad, in control of the southern provinces.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q2',
          text: 'After the death of Abu Saʿid, the Mongol court was most unhealthy for the courtiers.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        },
        {
          id: 'q3',
          text: 'Both Maḥmud Šāh and his protector Ḡiāṯ-al-Din Ḵᵛāja lost their lives in the first months of the ten years of murderous fighting that followed the Il-Khan’s death.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    }
  ]
})
