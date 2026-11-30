import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'rise-of-the-khwarazmshahs',
  names: [
    { text: 'Rise of the Khwarazmshahs', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1127' },
        cites: [
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
          }
        ]
      },
      {
        value: { d: '1128' },
        cites: [
          {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '12' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1200' },
        cites: [
          { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  prominence: 2,
  places: [
    {
      ref: 'place:gorganj',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        {
          source: 'iranica-bosworth-chorasmia-ii-in-islamic-times',
          loc: { section: 'CHORASMIA ii. In Islamic times', para: '2' }
        }
      ]
    },
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        }
      ]
    },
    {
      ref: 'polity:qara-khitai',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '2' } }
      ]
    },
    {
      ref: 'polity:ghurid-dynasty',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:atsiz',
      role: 'leader',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        }
      ]
    },
    {
      ref: 'person:il-arslan',
      role: 'leader',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '2' } }
      ]
    },
    {
      ref: 'person:tekish',
      role: 'leader',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } }
      ]
    },
    {
      ref: 'person:sanjar',
      role: 'head-of-state',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '3' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:reign-of-sanjar',
      rel: 'preceded-by',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        }
      ]
    },
    {
      ref: 'event:khwarazmshah-ghurid-war',
      rel: 'led-to',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'event:end-of-the-iraq-seljuks',
      rel: 'led-to',
      cites: [
        {
          source: 'iranica-luther-atabakan-e-azarbayjan',
          loc: { section: 'ATĀBAKĀN-E ĀḎARBĀYJĀN', para: '9' }
        }
      ]
    },
    {
      ref: 'event:mongol-invasion-of-the-khwarazmian-empire',
      rel: 'followed-by',
      cites: [
        {
          source: 'iranica-bosworth-chorasmia-ii-in-islamic-times',
          loc: { section: 'CHORASMIA ii. In Islamic times', para: '2' }
        }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'After the conquest of 432/1041 the Saljuqs installed a vassal dynasty who were given the ancient title of khwarazmshah (Paul). The Khwarazmshahs were directly appointed by the Great Saljuq sultan, and ruled the province as Saljuq governors.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q2',
          text: 'The governors were often Turkish slave commanders of the Saljuqs; one of them was Anūštigin Ḡaṛčaʾī, whose son Qoṭb-al-Dīn Moḥammad began in 490/1097 what became in effect a hereditary and largely independent line of ḵǰᵛārazmšāhs.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-chorasmia-ii-in-islamic-times',
            loc: { section: 'CHORASMIA ii. In Islamic times', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/chorasmia-ii'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'During the reign of Malekšāh his Turkish slave Anuštigin received the nominal title of khwarazmshah, although he seems never to have governed there',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'When Tekeš died in 596/1200 (Ebn al-Aṯīr, Beirut, XII, pp. 156-58), Ḡīāṯ-al-Dīn was able to take over most of the towns of Khorasan as far west as Besṭām in Qūmes.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        },
        {
          id: 'q5',
          text: 'The last of these shahs, Jalāl-al-Dīn Mingburnu (Mengbornī), came up against the Mongol invaders in the early decades of the 7th/13th century, and his defeats and death brought about the complete collapse of what had been an extensive though transient Ḵᵛārazmian empire built up north of the Oxus and in Persia proper by such shahs as Il-Arslan, Tekiš, and ʿAlāʾ-al-Dīn Moḥammad.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-chorasmia-ii-in-islamic-times',
            loc: { section: 'CHORASMIA ii. In Islamic times', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/chorasmia-ii'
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
            value: { d: '1097' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'When Anuštigin’s son Moḥammad (r. 490-521/1097-1127) was appointed khwarazmshah, he ruled the province as a loyal Saljuq governor',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1138' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'By 532/1138, however, the khwarazmshah was showing signs of wavering loyalty.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1141' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'After Sanjar’s military defeat in 536/1141 at the hands of the Qara Khitay, Atsız invaded Khorasan, but his rebellion was once again quelled, and Atsız and Sanjar were eventually reconciled.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1156-08-22' },
            cites: [
              {
                source: 'iranica-bosworth-il-arslan',
                loc: { section: 'IL-ARSLĀN', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Il-Arslān thus ascended the throne on 3 Rajab 551/22 August 1156, securing his position by imprisoning or executing potential rivals',
        lang: 'en',
        cite: { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '2' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/il-arslan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1165' },
            cites: [
              {
                source: 'iranica-bosworth-il-arslan',
                loc: { section: 'IL-ARSLĀN', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Il-Arslān hoped to take advantage of the confused situation in Khorasan, and in 560/1165 invaded it, besieging Ay-Aba in the citadel of Šādyāḵ at Nišāpur, but failed to capture it and had to withdraw',
        lang: 'en',
        cite: { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/il-arslan'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Tekesh_Mausoleum.JPG/1280px-Tekesh_Mausoleum.JPG',
    page: 'https://commons.wikimedia.org/wiki/File:Tekesh_Mausoleum.JPG',
    credit: { creator: 'Tim Williams' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  }
})
