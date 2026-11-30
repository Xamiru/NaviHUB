import { definePolity } from '../../schema'

export default definePolity({
  id: 'fatimid-caliphate',
  names: [
    { text: 'Fatimid caliphate', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  polityType: 'caliphate',
  start: {
    alts: [
      {
        value: { d: '0909' },
        cites: [
          {
            source: 'iranica-daftary-fatimids-relations-with-persia',
            loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1171' },
        cites: [
          {
            source: 'iranica-daftary-fatimids-relations-with-persia',
            loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:cairo',
      start: {
        alts: [
          {
            value: { d: '0973' },
            cites: [
              {
                source: 'iranica-daftary-fatimids-relations-with-persia',
                loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-daftary-fatimids-relations-with-persia',
          loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 160307 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'A major Ismaʿili Shiʿite dynasty, the Fatimids founded their own caliphate, in rivalry with the ʿAbbasids, and ruled over different parts of the Islamic world, from North Africa and Sicily to Palestine and Syria.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-fatimids-relations-with-persia',
            loc: { section: 'FATIMIDS, relations with Persia', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/fatimids'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'During the same period, the Shia Fatimids established themselves in Egypt and drove north against Syria.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        },
        {
          id: 'q3',
          text: 'In the long reign of the eighth Fatimid caliph al-Mostanṣer (427-87/1036-94), the Fatimid state embarked on its rapid decline, while the daʿwa activites outside the Fatimid dominions reached their peak.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-fatimids-relations-with-persia',
            loc: { section: 'FATIMIDS, relations with Persia', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/fatimids'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Fatimid_Caliphate.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Fatimid_Caliphate.jpg',
    credit: { creator: 'Kabz15' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
