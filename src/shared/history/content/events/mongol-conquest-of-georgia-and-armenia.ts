import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'mongol-conquest-of-georgia-and-armenia',
  names: [
    { text: 'Mongol conquest of Georgia and Armenia', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1236' },
        cites: [
          {
            source: 'iranica-armenia-vi',
            loc: {
              section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
              para: '20'
            }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1242' },
        cites: [
          {
            source: 'iranica-armenia-vi',
            loc: {
              section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
              para: '21'
            }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'mena'],
  prominence: 3,
  polities: [
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '6' }
        }
      ]
    },
    {
      ref: 'polity:kingdom-of-georgia',
      cites: [
        {
          source: 'iranica-armenia-vi',
          loc: {
            section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
            para: '20'
          }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'Čormaḡun',
      role: 'commander',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '6' }
        }
      ]
    },
    {
      name: 'Baiǰu Noyin',
      role: 'commander',
      cites: [
        {
          source: 'iranica-armenia-vi',
          loc: {
            section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
            para: '21'
          }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:battle-of-kose-dag', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Georgia’s decline began with the Mongol invasions of the 1220s, and, despite brief revivals, it proved inexorable.',
          lang: 'en',
          cite: {
            source: 'iranica-hitchins-georgia-ii-iranian-georgian-relations',
            loc: { section: 'GEORGIA ii. History of Iranian-Georgian Relations', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/georgia-ii-history'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'The mass movements of the population received new impetus with the conquest of Azarbaijan, eastern Armenia, and Šervān by No(Nōyān) and Sübedei (Sobtāy) Bahādor, generals of Jengiz Khan.',
          lang: 'en',
          cite: {
            source: 'iranica-armenia-vi',
            loc: {
              section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
              para: '20'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/armenia-vi'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'After 1258, when Hūlāgū (Hülegü) Khan founded the eastern Il-khanate which included the whole of Iran as well as the major part of Armenia and Georgia, a new unrestrained regime of systematic pillage and oppression was imposed on the peoples of those countries, which led to the massive annihilation of production capacity and the destruction of economic life',
          lang: 'en',
          cite: {
            source: 'iranica-armenia-vi',
            loc: {
              section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
              para: '21'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/armenia-vi'
          }
        },
        {
          id: 'q5',
          text: 'In 1259-61, rebellions took place against the Il-khanid yoke, particularly in eastern Armenia.',
          lang: 'en',
          cite: {
            source: 'iranica-armenia-vi',
            loc: {
              section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
              para: '25'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/armenia-vi'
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
            value: { d: '1242' },
            cites: [
              {
                source: 'iranica-armenia-vi',
                loc: {
                  section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
                  para: '21'
                }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'After the attack by Baiǰu Noyin in 1242, the Vilayet of “Arman” was created in the area of the former domains of the Šah-Armans, and thus in the major part of the entire historic Armenia the domination of the Mongols was established and then it was incorporated within the Il-khanid state.',
        lang: 'en',
        cite: {
          source: 'iranica-armenia-vi',
          loc: {
            section: 'ARMENIA AND IRAN vi. Armeno-Iranian relations in the Islamic period',
            para: '21'
          }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/armenia-vi'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/Mongols_Noyans_in_Greater_Armenia_and_Georgia_from_1236.png',
    page: 'https://commons.wikimedia.org/wiki/File:Mongols_Noyans_in_Greater_Armenia_and_Georgia_from_1236.png',
    credit: { creator: 'Denis Map Server' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
