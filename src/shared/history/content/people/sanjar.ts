import { definePerson } from '../../schema'

export default definePerson({
  id: 'sanjar',
  names: [
    { text: 'Sanjar', lang: 'en', role: 'primary' },
    {
      text: 'Aḥmad b. Malekšāh',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
        }
      ]
    },
    { text: 'سلطان سنجر', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1084-11' },
        cites: [
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
          }
        ]
      },
      {
        value: { d: '1086-10' },
        cites: [
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
          },
          {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '2' }
          }
        ]
      }
    ]
  },
  died: {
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
  diedIn: {
    ref: 'place:merv',
    cites: [
      {
        source: 'iranica-tor-sanjar',
        loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '18' }
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Subordinate sultan of Khorasan',
      polity: 'polity:great-seljuk-empire',
      start: {
        alts: [
          {
            value: { d: '1097' },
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
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
        }
      ]
    },
    {
      title: 'Great Sultan',
      polity: 'polity:great-seljuk-empire',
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
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
        }
      ]
    }
  ],
  family: [
    {
      person: 'person:malik-shah-i',
      rel: 'parent',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '7' }
        }
      ]
    },
    {
      person: 'person:berkyaruq',
      rel: 'sibling',
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '3' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/80/%22Sultan_Sanjar_and_the_Old_Woman%22%2C_Folio_from_a_Khamsa_%28Quintet%29_of_Nizami_MET_sf1997-295b.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:%22Sultan_Sanjar_and_the_Old_Woman%22,_Folio_from_a_Khamsa_(Quintet)_of_Nizami_MET_sf1997-295b.jpg',
    credit: { institution: 'The Metropolitan Museum of Art' },
    license: { id: 'cc0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Sanjar’s successful bid for the position of the Great Sultan was an anomalous triumph of the Turkish succession principle that headship of the dynasty or principality belonged to the oldest surviving male, rather than passing from father to son in a line of direct descent',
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
        },
        {
          id: 'q2',
          text: 'SANJAR, Aḥmad b. Malekšāh, Abu’l-Ḥāreth, Moʿezz-al-donyā-wa’l-din, Amir-al-moʾmenin, Burhān (b. Rajab 477/Nov. 1084 or Rajab 479/Oct. 1086; d. 552/1157-8), first subordinate sultan of Khorasan (r. 490-511/1097-1118) and then Great Sultan of the Great Saljuq empire (r. 511-52/1118-57).',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '1' }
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
      kind: 'early-life',
      quotes: [
        {
          id: 'q3',
          text: 'Sanjar was born, probably in 479/1086, in Sinjār, a town located in the borderland between Syria and the Jazira.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '2' }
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
      kind: 'career',
      quotes: [
        {
          id: 'q4',
          text: 'About 491/1098 Sanjar’s uterine brother Moḥammad Tapar (r. 498-511/1105-1118) began a contest for the great sultanate with Barkiāroq, a struggle that was to last until Barkiāroq’s death in 498/1105. Sanjar promptly defected from Barkiāroq’s service to Moḥammad Tapar’s to play a key role throughout this struggle. His most critical contribution occurred in 494/1101, when Sanjar rescued Moḥammad Tapar’s bid after his catastrophic military defeat at Barkiāroq’s hands.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q5',
          text: 'Sanjar’s military campaigns also led to the imposition of Saljuq control over important neighboring territories.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q6',
          text: 'First as subordinate sultan, and later as Great Sultan, Sanjar also duly, if sporadically, campaigned against the Ismaʿilis (see Ismaʿilism).',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '6' }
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
          id: 'q7',
          text: 'Not only was he the longest-reigning Muslim ruler of the pre-Mongol period (Ebn al-Jawzi, XVIII, p. 121), but he is also universally considered the greatest of the Saljuq sultans',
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
  ]
})
