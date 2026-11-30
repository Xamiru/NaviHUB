import { definePerson } from '../../schema'

export default definePerson({
  id: 'attar',
  names: [
    { text: 'Attar', lang: 'en', role: 'primary' },
    {
      text: 'Farīd-al-Dīn ʿAṭṭār',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-reinert-attar-farid-al-din',
          loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '1' }
        }
      ]
    },
    { text: 'عطار نیشابوری', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1145', approx: true },
        cites: [
          {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1221-04' },
        cites: [
          {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '3' }
          },
          {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '1' }
          }
        ]
      }
    ]
  },
  bornIn: {
    ref: 'place:nishapur',
    cites: [
      {
        source: 'iranica-reinert-attar-farid-al-din',
        loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '1' }
      }
    ]
  },
  diedIn: {
    ref: 'place:nishapur',
    cites: [
      {
        source: 'iranica-reinert-attar-farid-al-din',
        loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '1' }
      }
    ]
  },
  regions: ['iran'],
  roles: ['writer'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Attar_Mausoleum_295A.jpg/1280px-Attar_Mausoleum_295A.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Attar_Mausoleum_295A.jpg',
    credit: { creator: 'Morteza Aminoroayayi' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'While ʿAṭṭār’s works say little else about his life, they tell us that he practiced the profession of pharmacy and personally attended to a very large number of customers',
          lang: 'en',
          cite: {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/attar-farid-al-din'
          }
        },
        {
          id: 'q2',
          text: 'ʿAṬṬĀR, SHAIKH FARĪD-AL-DĪN, (شیخ فریدالدین عطّار) Persian poet, Sufi, theoretician of mysticism, and hagiographer, born ca. 540/1145-46 at Nīšāpūr, and died there in 618/1221.',
          lang: 'en',
          cite: {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/attar-farid-al-din'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Reliable information on ʿAṭṭār’s life is scarce.',
          lang: 'en',
          cite: {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/attar-farid-al-din'
          }
        },
        {
          id: 'q4',
          text: 'He died a violent death in the massacre which the Mongols inflicted on Nīšāpūr in Ṣafar, 618/April, 1221',
          lang: 'en',
          cite: {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/attar-farid-al-din'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q5',
          text: 'The thought-world depicted in ʿAṭṭār’s works reflects the whole evolution of the Sufi movement in its experiential, speculative, practical, and educational-initiatory ramifications.',
          lang: 'en',
          cite: {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/attar-farid-al-din'
          }
        },
        {
          id: 'q6',
          text: 'The only biographical date which ʿAṭṭār himself mentions in his writings, namely 573/1177 as the year of his completion of the Manṭeq al-ṭayr, is consistent with the foregoing but cannot be taken as conclusive evidence because the verse in question does not appear in all the manuscripts.',
          lang: 'en',
          cite: {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/attar-farid-al-din'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q7',
          text: 'From the second half of the 7th/13th century onward, ʿAṭṭār’s prose work, the Taḏkerat al-awlīāʾ, came to be widely read (list of mss. in Ritter, ibid., pp. 64ff.), but his greatness as a mystic, a poet, and a master of narrative was not discovered until the 9th/15th century.',
          lang: 'en',
          cite: {
            source: 'iranica-reinert-attar-farid-al-din',
            loc: { section: 'AṬṬĀR, FARĪD-AL-DĪN', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/attar-farid-al-din'
          }
        }
      ]
    }
  ]
})
