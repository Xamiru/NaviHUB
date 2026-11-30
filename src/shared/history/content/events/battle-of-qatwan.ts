import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-qatwan',
  names: [
    { text: 'Battle of Qatwan', lang: 'en', role: 'primary' },
    {
      text: 'Battle of Qaṭvān',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1141-09' },
        cites: [
          { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } },
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  prominence: 1,
  places: [
    {
      ref: 'place:qatvan-steppe',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    },
    {
      ref: 'place:samarkand',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:qara-khitai',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    },
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    },
    {
      ref: 'polity:qarakhanid-khanate',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    }
  ],
  sides: [
    {
      key: 'qara-khitai',
      name: 'The Qarā Ḵeṭāy',
      polity: 'polity:qara-khitai',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    },
    {
      key: 'qarakhanid-saljuq',
      name: 'The united Qarakhanid-Saljuq forces',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:yelu-dashi',
      role: 'leader',
      side: 'qara-khitai',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    },
    {
      ref: 'person:sanjar',
      role: 'leader',
      side: 'qarakhanid-saljuq',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:reign-of-sanjar',
      rel: 'related',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
        }
      ]
    },
    {
      ref: 'event:rise-of-the-khwarazmshahs',
      rel: 'contributed-to',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        }
      ]
    },
    {
      ref: 'event:khwarazmshah-qara-khitai-war',
      rel: 'followed-by',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '13' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The inevitable confrontation between the Qarā Ḵeṭāy and the Qarakhanids-Saljuqs took place near Samarkand, at Qaṭvān Steppe in Moḥarram 536/September 1141, resulting in the complete defeat of the united Qarakhanid-Saljuq forces and the captivity of Sanjar’s wife and a number of Saljuq grandees',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In the early 5th/12th century, when the Khitan rulers were defeated in their homeland, a Khitan prince of a collateral branch of the family led a Turco-Mongol military conglomeration westwards in search of a new patrimony.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q3',
          text: 'The Western Qarakhanids in Transoxania were vassals to Sanjar, the Saljuq sultan of Khorasan. The Gurkhan first conquered Farḡāna and its vicinity, then turned to Samarkand. There the Qarakhanids had much trouble with the rebellious nomadic Qarloq tribes, who asked the Qarā Ḵeṭāy to help, while the local Qarakhanid chief appealed to Sultan Sanjar. First, the Gurkhan addressed a letter to Sanjar, asking for clemency towards the Qarloq, but Sanjar was dismissive and, besides, called upon Daši to embrace Islam.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'The whole of Transoxania lay at Daši’s feet, and the ruler of the new Qarā Ḵeṭāy empire became the overlord of all Turkestan.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q5',
          text: 'Soon an extensive legend was woven around Daši’s robust personality in the remote medieval Christian world. Bishop Otto of Freising related in his Chronicon (or Historia de duabus civitatibus) that in 1145, the Syrian Bishop of Gabula (Ar. Jabala) arrived at the papal court to meet Pope Eugene III to ask for help against the imminent threat of Muslim advance against the Christians in the Holy Land. He recounted in the papal court that beyond Persia and Armenia there was a Christian land under the sovereignty of a Nestorian Christian king and priest called Prester John. The latter, he reported, attacked the Medes and Persians, whose commanders were the brothers Saniard, and vanquished them.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
          }
        },
        {
          id: 'q6',
          text: 'By peeling away the legendary accretions of the Prester John story, we find that the kernel of the narrative relates to the Qarā Ḵeṭāy’s victory over the Saljuq Sultan Sanjar in 582/1141. Rumors of this decisive battle must have spread also in the Middle East soon thereafter, and the Christian legendary imagination made a Christian hero out of the Qarā Ḵeṭāy Yelü Daši. The name Saniard is evidently just a slightly distorted form of Sanjar, and the reference to the Christianity of this faraway eastern land must be a dim allusion to the spread of Nestorian Christianity in Asia.',
          lang: 'en',
          cite: { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '11' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/qara-ketay'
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
            value: { d: '1130', approx: true },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'The Qara Khitay do not appear to have been a particularly formidable military force, as the Qarakhanids roundly defeated them around 524/1130 and their first territorial acquisition within the Muslim world, in Turkestan, was a result of political manoeuvering',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1141-09' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'The nomadic pressures first came to a head in Transoxiana in 536/1141 at the Battle of Qaṭvān, fought between Sanjar and the Qara Khitay, an offshoot of the Khitan rulers of northern China, Manchuria and Mongolia.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/KaraKhitaiAD1200.png/1280px-KaraKhitaiAD1200.png',
    page: 'https://commons.wikimedia.org/wiki/File:KaraKhitaiAD1200.png',
    credit: { creator: 'Gabagool' },
    license: { id: 'cc-by', version: '3.0', url: 'https://creativecommons.org/licenses/by/3.0' }
  }
})
