import { definePolity } from '../../schema'

export default definePolity({
  id: 'injuids',
  names: [
    { text: 'Injuids', lang: 'en', role: 'primary' },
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
  polityType: 'emirate',
  start: {
    alts: [
      {
        value: { d: '1325', approx: true },
        cites: [
          {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '1' }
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
  capitals: [
    {
      ref: 'place:shiraz',
      cites: [
        {
          source: 'iranica-limbert-abu-eshaq-inju',
          loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
        }
      ]
    }
  ],
  predecessors: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        { source: 'iranica-limbert-inju-dynasty', loc: { section: 'INJU DYNASTY', para: '1' } }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 1067513 }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Iran%2C_Shiraz%2C_Inju_Period%2C_14th_Century_-_Text_Page%2C_Persian_Verses_%28recto%29_from_the_Shahnama_of_Firdawsi_-_1945.387.a_-_Cleveland_Museum_of_Art.tif/lossy-page1-1280px-Iran%2C_Shiraz%2C_Inju_Period%2C_14th_Century_-_Text_Page%2C_Persian_Verses_%28recto%29_from_the_Shahnama_of_Firdawsi_-_1945.387.a_-_Cleveland_Museum_of_Art.tif.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Iran,_Shiraz,_Inju_Period,_14th_Century_-_Text_Page,_Persian_Verses_(recto)_from_the_Shahnama_of_Firdawsi_-_1945.387.a_-_Cleveland_Museum_of_Art.tif',
    credit: { institution: 'Cleveland Museum of Art' },
    license: { id: 'cc0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'INJU DYNASTY (ca. 725-754/1325-53), one of the minor dynasties that controlled Persia following the collapse of the Il-Khanid state.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '1' }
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
          text: 'Members of this family vied for power in southern Persia, and intermittently controlled Fārs, Isfahan, Kermān, and Lorestān.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'The seven years from the death of Abu Saʿid to Abu Esḥāq Inju’s taking undisputed control of Fārs in 1342 were years of anarchy and a complex, many-sided contest for power among regional chieftains.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '7' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'In 1357 the Mozaffarids captured Abu Esḥāq at Isfahan and sent him as a prisoner to Amir Moḥammad at Shiraz.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '28' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/inju' }
        }
      ]
    }
  ]
})
