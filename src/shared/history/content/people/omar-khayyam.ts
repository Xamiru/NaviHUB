import { definePerson } from '../../schema'

export default definePerson({
  id: 'omar-khayyam',
  names: [
    { text: 'Omar Khayyam', lang: 'en', role: 'primary' },
    {
      text: 'ʿOmar Ḵayyām',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-khayyam-omar-headword',
          loc: { section: 'KHAYYAM, OMAR', para: '1' }
        }
      ]
    },
    { text: 'عمر خیام', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1048', approx: true },
        cites: [
          {
            source: 'iranica-khayyam-omar-headword',
            loc: { section: 'KHAYYAM, OMAR', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1123', approx: true },
        cites: [
          {
            source: 'iranica-khayyam-omar-headword',
            loc: { section: 'KHAYYAM, OMAR', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['scholar', 'scientist', 'writer'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Tomb_of_Omar_Khayyam-Neishabur_city-Iran._01.jpg/1280px-Tomb_of_Omar_Khayyam-Neishabur_city-Iran._01.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Tomb_of_Omar_Khayyam-Neishabur_city-Iran._01.jpg',
    credit: { creator: 'Yasaman khayati' },
    license: { id: 'cc-by', version: '4.0', url: 'https://creativecommons.org/licenses/by/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The complete corpus of poetry attributed to Omar Khayyam consists of numerous robāʿis (quatrains, ruba’is) and three qeṭʿas (short topical poems) composed in Persian, as well as approximately forty verses in Arabic.',
          lang: 'en',
          cite: {
            source: 'iranica-mirafzali-khayyam-omar-ii-poetry',
            loc: { section: 'KHAYYAM, OMAR ii. POETRY', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/khayyam-omar-ii-poetry'
          }
        },
        {
          id: 'q2',
          text: 'KHAYYAM, OMAR (ABU’L-FATḤ ʿOMAR B. EBRĀHIM ḴAYYĀM NIŠĀPURI, b. ca. 439/1048; d. ca. 517/1123), celebrated polymath and poet, author of the Robāʿiyāt (Quatrains).',
          lang: 'en',
          cite: {
            source: 'iranica-khayyam-omar-headword',
            loc: { section: 'KHAYYAM, OMAR', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/khayyam-omar'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Other references to Khayyam’s travels cannot be dated with any degree of certainty.',
          lang: 'en',
          cite: {
            source: 'iranica-hamadani-khayyam-omar-i-life',
            loc: { section: 'KHAYYAM, OMAR i. LIFE', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/khayyam-omar-i-life'
          }
        },
        {
          id: 'q4',
          text: 'That Khayyam exerted considerable local influence and authority is also implied in a letter addressed to him by the poet Sanāʾi (d. ca. 525/1131), in which he sought Khayyam’s assistance to redress an unfounded accusation against his servant and subsequently against himself during a journey in Khorasan',
          lang: 'en',
          cite: {
            source: 'iranica-hamadani-khayyam-omar-i-life',
            loc: { section: 'KHAYYAM, OMAR i. LIFE', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/khayyam-omar-i-life'
          }
        },
        {
          id: 'q5',
          text: 'It seems likely, therefore, that Khayyam spent the years 467-72/1074-79 traveling in the western parts of the Saljuq empire while in the service of Malekšāh.',
          lang: 'en',
          cite: {
            source: 'iranica-hamadani-khayyam-omar-i-life',
            loc: { section: 'KHAYYAM, OMAR i. LIFE', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/khayyam-omar-i-life'
          }
        }
      ]
    }
  ]
})
