import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'chobanid-rule-in-azerbaijan',
  names: [
    { text: 'Chobanid rule in Azerbaijan', lang: 'en', role: 'primary' },
    {
      text: 'Chupanids',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1335-11-30' },
        cites: [
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '1' }
          },
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '9' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1357' },
        cites: [
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '1' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Charles Melville', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1356' },
        cites: [
          {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '16' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '20' }
        }
      ]
    },
    {
      ref: 'place:qarabagh',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '20' }
        }
      ]
    }
  ],
  polities: [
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
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:hasan-kuchak',
      role: 'leader',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '10' }
        }
      ]
    },
    {
      ref: 'person:malek-ashraf',
      role: 'leader',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '17' }
        }
      ]
    },
    {
      ref: 'person:amir-chupan',
      role: 'commander',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    },
    {
      ref: 'person:shaykh-hasan-buzurg',
      role: 'participant',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '10' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:golden-horde-conquest-of-tabriz', rel: 'followed-by' },
    { ref: 'event:jalayirid-rule-in-baghdad-and-tabriz', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The death of Abū Saʿīd without an heir and the absence of an obvious candidate for the succession left the second generation of Chobanids free to fish in the muddy waters that now closed over the head of the ruling family.',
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
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'The execution of Demašq Ḵᵛāja in Šawwāl 727/August 1327 was followed by a general attack on the Chobanid position.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'Even contemporary sources that are not openly partisan leave little doubt as to the verdict on twenty years of Chobanid rule.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '20' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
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
            value: { d: '1338-07-16' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Ḥasan(-e) Kūček marched east from Qarā Ḥeṣār to try conclusions with Ḥasan(-e) Bozorg. The opposing armies met in Alāṭāq on 27 Ḏu’l-ḥejja 738/16 July 1338, and the outcome was a triumph for the newly cohesive Chobanid forces',
        lang: 'en',
        cite: {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '10' }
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
            value: { d: '1340-06-26' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '12' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'Joined by Pīr-Ḥosayn, who had been ejected from Fārs, and by Sorḡān from Qarābāḡ, the Chobanid forces assembled in Ūjān and met the advancing Jalayerid army in the Jaḡātū/Čagātū (Zarrīnarūd) valley near Marāḡa on 29 Ḏu’l-ḥejja 740/26 June 1340. Ḥasan(-e) Kūček gained a substantial victory',
        lang: 'en',
        cite: {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '12' }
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
            value: { d: '1347', approx: true },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '18' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'The continuing presence of his rival Ḥasan(-e) Bozorg in Baghdad remained a spur to Chobanid intervention in Iraq, but a force led by Malek Ašraf’s brother Malek Aštar failed to take the city in spring-summer 748/1347 and was repelled with heavy losses.',
        lang: 'en',
        cite: {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '18' }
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
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Map_of_the_Chobanids_%28maximum_extent%2C_circa_1340%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Chobanids_(maximum_extent,_circa_1340).png',
    credit: { creator: 'Denis Map Server' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
