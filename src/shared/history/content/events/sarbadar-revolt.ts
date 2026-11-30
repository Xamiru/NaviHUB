import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'sarbadar-revolt',
  names: [
    { text: 'Sarbadar revolt', lang: 'en', role: 'primary' },
    {
      text: 'Sarbedār uprising',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'uprising',
  start: {
    alts: [
      {
        value: { d: '1337-03-13' },
        cites: [
          { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Faryumadi' }
        ]
      },
      {
        value: { d: '1337-03-16' },
        cites: [
          { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Ḥāfeẓ-e Abru' }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 2,
  places: [
    {
      ref: 'place:sabzevar',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:sarbadars',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '1' } }
      ]
    },
    {
      ref: 'polity:ilkhanate',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:abd-al-razzaq-bashtini',
      role: 'leader',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
      ]
    },
    {
      ref: 'person:wajih-al-din-masud',
      role: 'leader',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '13' } }
      ]
    },
    {
      name: 'ʿAlāʾ-al-Din Moḥammad Faryumadi',
      role: 'participant',
      cites: [
        { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
      ]
    }
  ],
  related: [
    { ref: 'event:death-of-abu-said-and-the-collapse-of-the-ilkhanate', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Almost all narrative sources agree that it was widespread resentment at fiscal abuses of the Il-Khānid authorities in Khorāsān that triggered the Faryumadi Sarbedār uprising.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'The Bāštin uprising was only one of the consequences of the crippling fiscal pressures imposed by bureaucrats such as ʿAlāʾ-al-Din Moḥammad Faryumadi with the objective of financing military campaigns of Toḡāy-Timur, a local claimant to the Il-Khanid throne.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        },
        {
          id: 'q3',
          text: 'The date of the uprising shows that it did not erupt immediately upon the death of Abu Saʿid, but sixteen months later, under different circumstances, at a time the anarchy had engulfed the Il-Khanid empire.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'Nishapur, Sabzevār, and Jovayn remained under the control of the Sarbedārs, but they had to pay tribute to Ṭoḡāy-Timur.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '17' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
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
            value: { d: '1337-03-13' },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Faryumadi' }
            ]
          },
          {
            value: { d: '1337-03-16' },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Ḥāfeẓ-e Abru' }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'In Bāštin, a small village to the southwest of Bayhaq, a group of dissenters attempted to kill the local tax collector ʿAlāʾ-al-Din Moḥammad Faryumadi and then put up a an armed resistance against the troops sent to suppress the uprising',
        lang: 'en',
        cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '9' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/sarbedars'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1337-09-09' },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'ʿAbd-al-Razzāq, who had been joined by his brother Wajih-al-Din Masʿud, then seized Sabzevār on 9 September 1337/12 Ṣafar 738, killing several members of Faryumadi’s relatives during the infighting',
        lang: 'en',
        cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '11' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/sarbedars'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1342' },
            cites: [
              { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '16' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'In 1342, Arḡun-Šāh and ʿAlāʾ-al-Din Faryumadi, allied with Ṭoḡāy-Timur, failed at retaking the town.',
        lang: 'en',
        cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '16' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/sarbedars'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Coin_of_Ali_Mu%27ayyad_Sarbedar_.jpg/1280px-Coin_of_Ali_Mu%27ayyad_Sarbedar_.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Coin_of_Ali_Mu%27ayyad_Sarbedar_.jpg',
    credit: { creator: 'M.samei' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
