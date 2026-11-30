import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'death-of-abu-said-and-the-collapse-of-the-ilkhanate',
  names: [
    {
      text: 'Death of Abu Said and the collapse of the Ilkhanate',
      lang: 'en',
      role: 'primary'
    }
  ],
  researched: '2026-11-20',
  type: 'dissolution',
  start: {
    alts: [
      {
        value: { d: '1335-11-30' },
        cites: [
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
          },
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 1,
  places: [
    {
      ref: 'place:qarabagh',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
        }
      ]
    },
    {
      ref: 'place:soltaniyeh',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
        }
      ]
    },
    {
      ref: 'polity:chobanids',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:golden-horde',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:abu-said-bahadur-khan',
      role: 'leader',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:chobanid-rule-in-azerbaijan', rel: 'followed-by' },
    { ref: 'event:sarbadar-revolt', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Abū Saʿīd died at his headquarters in the Qarābāḡ region on 13 Rabīʿ II 736/30 November 1335, and was buried at Solṭānīya.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'The last of the Il-khans was Abu Saʿid, the son of Öljeytü, who was twelve years old at the time of his accession to the throne.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The absence of a son, and indeed of any close male relative, to succeed him proved catastrophic for the Il-khanid state.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q5',
          text: 'For the next decade or more it was racked by disputes among rival claimants from the imperial family, of whom some, such as Abū Saʿīd’s immediate successor Arpā, were not even direct descendants of Hülegü.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q7',
          text: 'Two days after the battle ʿAlī Pādšāh established his Hülegüid puppet, Mūsā Khan, on the vacant throne.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        },
        {
          id: 'q8',
          text: 'But the khan of the Golden Horde returned to the offensive at the very end of Abū Saʿīd’s reign, and the Il-khan was in fact advancing to meet him at the time of his death.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q9',
          text: 'After Ghazan\'s nephew, Abu Said, died in 1335, however, Iran again lapsed into petty dynasties--the Salghurid, Muzaffarid, Inju, and Jalayirid--under Mongol commanders, old Seljuk retainers, and regional chiefs.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Invasions of the Mongols and Tamerlane', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/10.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1336-02', notAfter: '1336-03' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '9' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'One of Arpā’s first actions following his defeat of Ozbek was to marry Sātī Beg, sister of Abū Saʿīd and former wife of Čobān, in Rajab 736/February-March 1336',
        lang: 'en',
        cite: {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '9' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/chobanids'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1336-07-24' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '9' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Shaikh Ḥasan(-e) Bozorg put forward his own candidate, Moḥammad Khan, whom he installed in Tabrīz after first killing ʿAlī Pādšāh and putting Mūsā Khan to flight in a strange battle of fluctuating fortunes at Qarā Darra on 14 Ḏu’l-ḥejja/24 July 1336',
        lang: 'en',
        cite: {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '9' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/chobanids'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Ilhanli_Ebu_said_enguriye_720.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Ilhanli_Ebu_said_enguriye_720.jpg',
    credit: { institution: 'eroncoins.com' },
    license: { id: 'public-domain' }
  }
})
