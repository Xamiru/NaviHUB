import { definePerson } from '../../schema'

export default definePerson({
  id: 'romanos-iv-diogenes',
  names: [
    { text: 'Romanos IV Diogenes', lang: 'en', role: 'primary' },
    {
      text: 'Romanus IV Diogenes',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
        }
      ]
    },
    { text: 'Ρωμανός Διογένης', lang: 'el', role: 'native' }
  ],
  researched: '2026-11-21',
  regions: ['mena', 'europe'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Byzantine emperor',
      polity: 'polity:byzantine-empire',
      start: {
        alts: [
          {
            value: { d: '1068' },
            cites: [
              {
                source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
                loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1071' },
            cites: [
              {
                source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
                loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
          loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
        },
        { source: 'britannica-1911-romanus', loc: { section: 'Romanus', para: '7' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Byzantium%2C_11th_century_-_Nomisma_with_Eudocia_and_Romanus_IV_Diogenes_-_1964.425_-_Cleveland_Museum_of_Art.tif/lossy-page1-1280px-Byzantium%2C_11th_century_-_Nomisma_with_Eudocia_and_Romanus_IV_Diogenes_-_1964.425_-_Cleveland_Museum_of_Art.tif.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Byzantium,_11th_century_-_Nomisma_with_Eudocia_and_Romanus_IV_Diogenes_-_1964.425_-_Cleveland_Museum_of_Art.tif',
    credit: { institution: 'Cleveland Museum of Art' },
    license: { id: 'cc0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'As part of a campaign by the Byzantine emperor, Romanus Diogenes, in response to the continual Turkish raiding into his territories, the Byzantines attacked Manbeǰ in Syria and the upper Euphrates; negotiations and a truce followed',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'After releasing himself by the promise of a large ransom and the conclusion of a peace, he turned his arms against the pretender Michael VII., but was compelled after a defeat to resign the empire and retire to the island of Prote, where he soon died in great misery.',
          lang: 'en',
          cite: { source: 'britannica-1911-romanus', loc: { section: 'Romanus', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Romanus'
          }
        }
      ]
    }
  ]
})
