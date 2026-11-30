import { definePolity } from '../../schema'

export default definePolity({
  id: 'salghurid-atabegs',
  names: [
    { text: 'Salghurid atabegs', lang: 'en', role: 'primary' },
    {
      text: 'Salghurids',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-spuler-atabakan-e-fars',
          loc: { section: 'ATĀBAKĀN-E FĀRS', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'emirate',
  start: {
    alts: [
      {
        value: { d: '1148' },
        cites: [
          {
            source: 'iranica-spuler-atabakan-e-fars',
            loc: { section: 'ATĀBAKĀN-E FĀRS', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1284', approx: true },
        cites: [
          {
            source: 'iranica-spuler-atabakan-e-fars',
            loc: { section: 'ATĀBAKĀN-E FĀRS', para: '9' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ATĀBAKĀN-E FĀRS, princes of the Salghurid dynasty who ruled Fārs in the 6th/12th and 7th/13th centuries, initially with the status of atābak.',
          lang: 'en',
          cite: {
            source: 'iranica-spuler-atabakan-e-fars',
            loc: { section: 'ATĀBAKĀN-E FĀRS', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan-e-fars'
          }
        },
        {
          id: 'q2',
          text: 'They were descended from the chief of a Turkmen clan, the Salḡūr or Salūr, who had accompanied the Saljuq sultan Ṭoḡril on the migration into Khorasan in the mid 5th/11th century. One of his descendants, Sonqor b. Mawdūd, a nephew of the amir Būz Aba, seized power in Fārs in 543-44/1148 but remained tributary to the Saljuqs.',
          lang: 'en',
          cite: {
            source: 'iranica-spuler-atabakan-e-fars',
            loc: { section: 'ATĀBAKĀN-E FĀRS', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan-e-fars'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Sonqor, who had surrounded himself with the usual array of a princely court, died at the town of Bayżā in 556/1161 and was succeeded by his brother Zangī b. Mawdūd.',
          lang: 'en',
          cite: {
            source: 'iranica-spuler-atabakan-e-fars',
            loc: { section: 'ATĀBAKĀN-E FĀRS', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan-e-fars'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'The deposition of Ābeš marked the end of the dynasty of the Salghurid atābaks of Fārs.',
          lang: 'en',
          cite: {
            source: 'iranica-spuler-atabakan-e-fars',
            loc: { section: 'ATĀBAKĀN-E FĀRS', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/atabakan-e-fars'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Coin_of_Abish_Khatun_citing_Ilkhan_Abaqa_as_overlord.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Coin_of_Abish_Khatun_citing_Ilkhan_Abaqa_as_overlord.jpg',
    credit: { institution: 'Classical Numismatic Group' },
    license: { id: 'cc-by-sa', version: '2.5', url: 'https://creativecommons.org/licenses/by-sa/2.5' }
  }
})
