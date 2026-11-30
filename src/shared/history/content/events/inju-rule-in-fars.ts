import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'inju-rule-in-fars',
  names: [
    { text: 'Inju rule in Fars', lang: 'en', role: 'primary' },
    {
      text: 'Inju dynasty',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1325', approx: true },
        cites: [
          {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '1' }
          },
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
        value: { d: '1353' },
        cites: [
          {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:shiraz',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '2' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:injuids',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '1' } }
      ]
    },
    {
      ref: 'polity:ilkhanate',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '2' } }
      ]
    },
    {
      ref: 'polity:chobanids',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '1' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:mahmud-shah-inju',
      role: 'leader',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '2' } }
      ]
    },
    {
      ref: 'person:abu-ishaq-inju',
      role: 'leader',
      cites: [
        {
          source: 'iranica-limbert-inju-dynasty',
          loc: { section: 'INJU DYNASTY', para: '15' }
        }
      ]
    },
    {
      ref: 'person:amir-chupan',
      role: 'participant',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '2' } }
      ]
    }
  ],
  related: [
    { ref: 'event:muzaffarid-conquest-of-shiraz', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'About 1325, while a descendant of the Salghurid Atābeks was still nominal ruler in Fārs, Amir Čupān sent Šaraf-al-Din Maḥmud to Shiraz as his tax agent to supervise the inju.',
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
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'The family took its name from the title of Šaraf-al-Din Maḥmud, who administered Mongol state lands (inju) in Fārs.',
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
      kind: 'course',
      quotes: [
        {
          id: 'q6',
          text: 'Abu Esḥāq, now the last surviving son of Maḥmud Šāh Inju, moved to avenge his brother’s death.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '15' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'Contemporaries such as the historian Zarkub and the poet Hafez praised Abu Esḥāq Inju for his intelligence, bravery, chivalry, and generosity.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '18' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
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
      quote: {
        id: 'q8',
        text: 'In 1334 the ruler Abu Saʿid (for reasons not mentioned in the sources) removed Maḥmud Šāh from his position as governor of Fārs and replaced him with a Mongol officer, Amir Mosāfer Ināq.',
        lang: 'en',
        cite: { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '3' } },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1337' },
            cites: [
              {
                source: 'iranica-limbert-inju-dynasty',
                loc: { section: 'INJU DYNASTY', para: '8' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'In 1337 fighting broke out between the two brothers after Amir Kayḵosrow killed his brother’s minister.',
        lang: 'en',
        cite: { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '8' } },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1342' },
            cites: [
              {
                source: 'iranica-limbert-inju-dynasty',
                loc: { section: 'INJU DYNASTY', para: '14' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Yāḡi Basti could not endure being Masʿud Šāh’s deputy and guest in Shiraz, and in 1342 the Čupani’s men murdered Jalāl-al-Din Masʿud Šāh as he left the bath',
        lang: 'en',
        cite: {
          source: 'iranica-limbert-inju-dynasty',
          loc: { section: 'INJU DYNASTY', para: '14' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Iran%2C_Shiraz%2C_Inju_Period%2C_14th_Century_-_Text_Page%2C_Persian_Verses_%28recto%29_from_the_Shahnama_of_Firdawsi_-_1945.387.a_-_Cleveland_Museum_of_Art.tif/lossy-page1-1280px-Iran%2C_Shiraz%2C_Inju_Period%2C_14th_Century_-_Text_Page%2C_Persian_Verses_%28recto%29_from_the_Shahnama_of_Firdawsi_-_1945.387.a_-_Cleveland_Museum_of_Art.tif.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Iran,_Shiraz,_Inju_Period,_14th_Century_-_Text_Page,_Persian_Verses_(recto)_from_the_Shahnama_of_Firdawsi_-_1945.387.a_-_Cleveland_Museum_of_Art.tif',
    credit: { institution: 'Cleveland Museum of Art' },
    license: { id: 'cc0' }
  }
})
