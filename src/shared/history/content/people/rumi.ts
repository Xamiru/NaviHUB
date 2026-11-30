import { definePerson } from '../../schema'

export default definePerson({
  id: 'rumi',
  names: [
    { text: 'Rumi', lang: 'en', role: 'primary' },
    {
      text: 'Jalāl-al-Din Moḥammad Balḵi Rumi',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-mojaddedi-rumi-teachings',
          loc: { section: 'RUMI, JALĀL-AL-DIN viii. Rumi’s Teachings', para: '3' }
        }
      ]
    },
    { text: 'جلال‌الدین محمد بلخی', lang: 'fa', role: 'native' },
    { text: 'مولوی', lang: 'fa', role: 'alternative' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1207' },
        cites: [
          {
            source: 'loc-name-authority-rumi',
            loc: { section: 'Jalāl al-Dīn Rūmī, Maulana, 1207-1273' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1273' },
        cites: [
          {
            source: 'iranica-mojaddedi-rumi-teachings',
            loc: { section: 'RUMI, JALĀL-AL-DIN viii. Rumi’s Teachings', para: '3' }
          },
          {
            source: 'loc-name-authority-rumi',
            loc: { section: 'Jalāl al-Dīn Rūmī, Maulana, 1207-1273' }
          }
        ]
      }
    ]
  },
  regions: ['mena', 'iran'],
  roles: ['writer', 'scholar'],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Jalal_al-Din_Rumi%2C_Maulana_-_The_King_of_the_Elephants_-_Walters_W626135A_-_Full_Page.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Jalal_al-Din_Rumi,_Maulana_-_The_King_of_the_Elephants_-_Walters_W626135A_-_Full_Page.jpg',
    credit: { institution: 'Walters Art Museum' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Jalāl-al-Din Moḥammad Balḵi Rumi’s (q.v.; d. 672/1273) magnum opus is his didactic poem, the Maṯnawi (q.v.), and his main prose work is the Fihe mā fihe, which was compiled from the notes of students at his teaching circle.',
          lang: 'en',
          cite: {
            source: 'iranica-mojaddedi-rumi-teachings',
            loc: { section: 'RUMI, JALĀL-AL-DIN viii. Rumi’s Teachings', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/rumi-jalal-al-din-teachings'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q2',
          text: 'The Fihe mā fihe is the most important source for the actual situation of Rumi’s teaching, since it is a collection of the notes of students attending his circle.',
          lang: 'en',
          cite: {
            source: 'iranica-mojaddedi-rumi-teachings',
            loc: { section: 'RUMI, JALĀL-AL-DIN viii. Rumi’s Teachings', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/rumi-jalal-al-din-teachings'
          }
        },
        {
          id: 'q3',
          text: 'The Maṯnawi is also informative about Rumi’s private sessions with his deputy Ḥosām-al-Din Čalabi, which are elaborated upon in the biographical tradition',
          lang: 'en',
          cite: {
            source: 'iranica-mojaddedi-rumi-teachings',
            loc: { section: 'RUMI, JALĀL-AL-DIN viii. Rumi’s Teachings', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/rumi-jalal-al-din-teachings'
          }
        }
      ]
    }
  ]
})
