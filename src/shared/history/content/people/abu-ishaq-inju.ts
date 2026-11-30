import { definePerson } from '../../schema'

export default definePerson({
  id: 'abu-ishaq-inju',
  names: [
    { text: 'Abu Ishaq Inju', lang: 'en', role: 'primary' },
    {
      text: 'Abū Esḥāq Īnjū',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-limbert-abu-eshaq-inju',
          loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
        }
      ]
    },
    { text: 'ابواسحاق اینجو', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1321' },
        cites: [
          {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1358-05' },
        cites: [
          {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '8' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1359' },
        cites: [
          {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Ruler of Fars',
      polity: 'polity:injuids',
      start: {
        alts: [
          {
            value: { d: '1343' },
            cites: [
              {
                source: 'iranica-limbert-inju-dynasty',
                loc: { section: 'INJU DYNASTY', para: '17' }
              },
              {
                source: 'iranica-limbert-abu-eshaq-inju',
                loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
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
                source: 'iranica-wing-mozaffarids',
                loc: { section: 'MOZAFFARIDS', para: '7' }
              },
              {
                source: 'iranica-limbert-inju-dynasty',
                loc: { section: 'INJU DYNASTY', para: '1' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Patrick Wing', discipline: 'historian' }
            ]
          },
          {
            value: { d: '1354' },
            cites: [
              {
                source: 'iranica-limbert-abu-eshaq-inju',
                loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-limbert-abu-eshaq-inju',
          loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
        },
        {
          source: 'iranica-limbert-inju-dynasty',
          loc: { section: 'INJU DYNASTY', para: '17' }
        }
      ]
    }
  ],
  family: [
    {
      person: 'person:mahmud-shah-inju',
      rel: 'parent',
      cites: [
        {
          source: 'iranica-limbert-abu-eshaq-inju',
          loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Coin_of_Abu_Ishaq_Inju.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Coin_of_Abu_Ishaq_Inju.jpg',
    credit: { creator: 'Classical Numismatic Group' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Abū Esḥāq was the youngest of four sons of Šaraf-al-dīn Maḥmūd Shah b. Moḥammad Īnǰū, governor of Fārs under the last Mongol Il-khan, Sultan Abū Saʿīd Bahādor.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'In 737/1336 he was sent by his brother Masʿūd Shah to attempt to take Yazd and Kermān without mounting a major military expedition.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Abū Esḥāq began to take a more active political role after the capture of Shiraz by the Chupanid Pīr Ḥosayn in 741/1340.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        },
        {
          id: 'q4',
          text: 'Both Masʿūd Shah and his brother Abū Esḥāq allied themselves with rival members of the Chupanid family to plot separately the recapture of Fārs and the avenging of the death of their brother, Amīr Moḥammad, who had earlier been murdered by Pīr Ḥosayn.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        },
        {
          id: 'q5',
          text: 'After the death of Ḥasan Kūček, Abū Esḥāq held almost unchallenged control of Fārs, Isfahan, and the Persian Gulf coast.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        },
        {
          id: 'q6',
          text: 'It is difficult to understand Abū Esḥāq’s reasons for undertaking his disastrous campaigns against the Mozaffarids between 746/1345 and 753/1352.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q7',
          text: 'Abū Esḥāq and a few followers fled Shiraz and took refuge in the strong fortress Qaḷʿa-ye Sefīd.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        },
        {
          id: 'q8',
          text: 'He was brought as a prisoner to Amīr Mobārez-al-dīn at Shiraz, where he was executed by Amir Qoṭb-al-dīn',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q9',
          text: 'While poets and historians praise Abū Esḥāq’s wisdom, courage, and generosity, the sources also reveal that he unwisely distrusted the people of Shiraz, who faithfully supported him and his family against rivals.',
          lang: 'en',
          cite: {
            source: 'iranica-limbert-abu-eshaq-inju',
            loc: { section: 'ABŪ ESḤĀQ ĪNJŪ', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-eshaq-inju'
          }
        }
      ]
    }
  ]
})
