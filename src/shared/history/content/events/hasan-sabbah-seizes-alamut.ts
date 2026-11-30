import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'hasan-sabbah-seizes-alamut',
  names: [
    { text: 'Hasan-i Sabbah seizes Alamut', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'founding',
  start: {
    alts: [
      {
        value: { d: '1090' },
        cites: [
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
          },
          { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '10' } }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 1,
  places: [
    {
      ref: 'place:alamut',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } }
      ]
    },
    {
      ref: 'place:qazvin',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '1' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:nizari-ismaili-state',
      cites: [
        { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' } }
      ]
    },
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:hasan-sabbah',
      role: 'leader',
      cites: [
        { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' } }
      ]
    },
    {
      name: 'ʿAbd-al-Malek b. ʿAṭṭāš',
      role: 'participant',
      cites: [
        { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } }
      ]
    }
  ],
  related: [
    { ref: 'event:assassination-of-nizam-al-mulk', rel: 'followed-by' },
    { ref: 'event:fall-of-alamut', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In order to regroup their forces territorially and realize their dream of a society on the margin of the Muslim world, the Ismaʿilis captured many fortresses in Kūhestān, the south of Khorasan, Fārs, Qūmes, the Zagros, and Syria; in 483/1090, Ḥasan Ṣabbāḥ, ʿAbd-al-Malek’s lieutenant, took the castle of Alamūt in Shiʿite Daylam and made it the center of the movement.',
          lang: 'en',
          cite: { source: 'iranica-hourcade-alamut', loc: { section: 'ALAMŪT', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alamut'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In Ramażān 464/May-June 1072, the newly initiated Ḥasan managed to impress ʿAbd-al-Malek b. ʿAṭṭāš, the chief Ismaʿili dāʿi in the Saljuq territories, to such an extent that he appointed him to a position in the daʿwa (mission) organization.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q3',
          text: 'Ḥasan reached Egypt in Ṣafar 471/August 1078 and spent three years there, first in Cairo and then in Alexandria, before returning to Isfahan.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q4',
          text: 'He targeted for his headquarters the fortress of Alamut, located in the central Alborz mountains of the Rudbār region.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'Ḥasan made the fortress impregnable, and improved the cultivation and irrigation systems of the Alamut valley to make it self-sufficient in food production.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q6',
          text: 'In this way, in less than two years after the capture of Alamut, Ḥasan Ṣabbāḥ had founded an independent territorial state for the Persian Ismaʿilis in the midst of the Saljuq sultanate.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q7',
          text: 'Ḥasan also established an important library at Alamut, whose collections of manuscripts and scientific instruments had grown to impressive proportions by the time the Mongols destroyed the fortress in 654/1256.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1087', approx: true },
            cites: [
              {
                source: 'iranica-daftary-hasan-sabbah',
                loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'By around 480/1087, Ḥasan was concentrating his efforts on the region of Deylam, which was a stronghold of Shiʿism remote from the centers of Saljuq control.',
        lang: 'en',
        cite: { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1090' },
            cites: [
              {
                source: 'iranica-daftary-hasan-sabbah',
                loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Ḥasan, who soon became the dāʿi of Deylam, reinvigorated the daʿwa activities in northern Persia and finally seized Alamut in 483/1090 by a clever plan of infiltration.',
        lang: 'en',
        cite: { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1091' },
            cites: [
              {
                source: 'iranica-daftary-hasan-sabbah',
                loc: { section: 'ḤASAN ṢABBĀḤ', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'In 484/1091, Ḥasan sent the dāʿi Ḥosayn Qāʾeni to his native land in southeastern Khorasan to mobilize support there.',
        lang: 'en',
        cite: { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '6' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Alamut_Castle%2C_Qazvin_-_1.jpg/1280px-Alamut_Castle%2C_Qazvin_-_1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Alamut_Castle,_Qazvin_-_1.jpg',
    credit: { creator: 'ImanFakhri' },
    license: { id: 'cc0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' }
  }
})
