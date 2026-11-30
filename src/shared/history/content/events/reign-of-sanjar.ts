import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'reign-of-sanjar',
  names: [
    { text: 'Reign of Sanjar', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1118' },
        cites: [
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1157' },
        cites: [
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
          },
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:merv',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:abbasid-caliphate',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '10' }
        }
      ]
    },
    {
      ref: 'polity:khwarazmian-empire',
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
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
        }
      ]
    },
    {
      ref: 'polity:ghurid-dynasty',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '16' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:sanjar',
      role: 'head-of-state',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
        }
      ]
    },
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
      name: 'al-Mostaršed be’llāh',
      role: 'leader',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '10' }
        }
      ]
    },
    {
      name: 'Maḥmud b. Moḥammad',
      role: 'leader',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '8' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:seljuk-succession-war-1092-1105',
      rel: 'preceded-by',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '7' }
        }
      ]
    },
    {
      ref: 'event:battle-of-qatwan',
      rel: 'related',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '14' }
        }
      ]
    },
    {
      ref: 'event:oghuz-revolt-and-captivity-of-sanjar',
      rel: 'followed-by',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
        }
      ]
    },
    {
      ref: 'event:rise-of-the-khwarazmshahs',
      rel: 'related',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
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
          text: 'The Saljuq sultanate had been greatly weakened by the succession struggles of 485-498/1092-1105 which the Saljuq magnates had encouraged and fomented. The relative weakness of the Great Sultan continued to some degree throughout the rule of Moḥammad Tapar who struggled to rein in the centrifugal forces of diverse amirs while rebuilding the power of the great sultan (Sanaullah, pp. 114-32). This was fully accomplished, however, only under Sanjar, who is regarded by the sources as having not only successfully reconstituted, but also expanded the empire of his father, Malekšāh',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q2',
          text: 'Though most 20th century historians do not have a particularly high opinion of Sanjar, his sultanate is viewed in the Muslim sources as a Golden Age.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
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
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Sanjar’s successful bid for the position of the Great Sultan was an anomalous triumph of the Turkish succession principle that headship of the dynasty or principality belonged to the oldest surviving male, rather than passing from father to son in a line of direct descent (Bosworth, pp. 119-20). Throughout the Saljuq domains upon, upon the death of any sultan, this Turkish succession principle was routinely challenged by the Saljuq magnates.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '8' }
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
          text: 'Sanjar’s death marked the true end of the Saljuq empire, since Saljuq rule continued in Iraq and Azarbaijan, as the Muslim sources note, in name only.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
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
      kind: 'legacy',
      quotes: [
        {
          id: 'q5',
          text: 'Some of the greatest luminaries of Persian literature, among them Moʿezzi (b. ca. 439/1048; d. after 518/1125), Neẓāmi ʿArużi Samarqandi (d. after 547/1152; see Čahār maqāla), and Anwari (d. after 556/1160) graced his court, witnesses to the cultural efflorescence of Sanjar’s reign',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q6',
          text: 'His reign was notable for security and prosperity, as the sultan encouraged patronage of the ʿolamāʾ and forged close connections between the religious classes and the government',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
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
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'In accordance with the Turkish practice of assigning the provinces of the empire as appanages to various family members under the supreme rule of one Great Sultan, Sanjar was in 490/1097 appointed subordinate sultan of Khorasan by his half-brother Barkiāroq (r. 487-98/1094-1105) under the tutelage of an atābak',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '3' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1101' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'In 495/1101-2 Khorasan was invaded by the Qarakhanid ruler of Bukhara, Qāder Khān Jebril b. ʿOmar (r. 492-95/1099-1102), with the connivance of one of Sanjar’s commanders (sing. amir).',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '5' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1119' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '8' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'After the death of Moḥammad Tapar, his son Maḥmud b. Moḥammad, who was married to a daughter of Sanjar, was declared Great Sultan by his amirs in Baghdad and confirmed by the ʿAbbasid caliph al-Mostaršed be’llāh (r. 512-39/1118-35), yet at least two of Maḥmud’s brothers, Masʿud and Ṭoḡrel, contested his claim. Almost immediately Sanjar prepared to challenge his nephew Maḥmud by adopting the honorific Moʿezz-al-donyā wa’l-din, that had belonged to Malekšāh and which Maḥmud also had adopted. Their armies clashed in the summer of 513/1119 and, after a fierce battle, Sanjar emerged as the undisputed Great Sultan of the Saljuq empire.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '8' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1126' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'As Great Sultan Sanjar ordered massacres of Ismaʿilis in Khorasan in 520/1126, as well as in the following year when he led a campaign against Alamut.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '6' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1135' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'The tension between the Saljuqs and the ʿAbbasid caliph became a crisis in 529/1135, when Mostaršed challenged Sanjar’s nephew Masʿud, who at the time was the subordinate sultan of Iraq, in battle.',
        lang: 'en',
        cite: {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '10' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Turkmenistan_-_Sultan_Sanjar_mausoleum.jpg/1280px-Turkmenistan_-_Sultan_Sanjar_mausoleum.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Turkmenistan_-_Sultan_Sanjar_mausoleum.jpg',
    credit: { creator: 'P. Hughes' },
    license: { id: 'cc-by', version: '4.0', url: 'https://creativecommons.org/licenses/by/4.0' }
  }
})
