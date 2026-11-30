import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'seljuk-succession-war-1092-1105',
  names: [
    { text: 'Seljuk succession war, 1092-1105', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1092' },
        cites: [
          { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } }
        ]
      },
      {
        value: { d: '1094' },
        cites: [
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Farhad Daftary', discipline: 'historian' }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1105' },
        cites: [
          { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } },
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '13' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:isfahan',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } }
      ]
    },
    {
      ref: 'place:rayy',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:berkyaruq',
      role: 'leader',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } }
      ]
    },
    {
      name: 'Moḥammad Tapar',
      role: 'combatant',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } }
      ]
    },
    {
      name: 'Tutuš b. Alp Arslān',
      role: 'combatant',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } }
      ]
    },
    {
      name: 'Terken Ḵātun',
      role: 'participant',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } }
      ]
    },
    {
      ref: 'person:sanjar',
      role: 'combatant',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:assassination-of-nizam-al-mulk',
      rel: 'caused-by',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'When Malekšāh died, his widow Terken (Torkān) Ḵātūn attempted to place her four-year-old son Maḥmūd on the throne in Isfahan.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/barkiaroq'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'The fact that Malekšāh left no adult sons goes a considerable way toward explaining why the mighty edifice of his empire now began to crumble, so that Barkīāroq’s reign conventionally marks the opening stages of the decline of Great Saljuq unity in Iran and the Fertile Crescent.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/barkiaroq'
          }
        },
        {
          id: 'q3',
          text: 'Moreover, the older Turkish tribal traditions of a patrimonial share-out of territories, in the absence of a single, mature, dominant, and experienced leader, reasserted themselves now, just as they had done twenty years previously around the time of Malekšāh’s father Alp Arslān.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/barkiaroq'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The remaining years of Barkīāroq’s reign were filled with continuous warfare and campaigns against Moḥammad, with the allegiance of the great Turkish amirs constantly changing, their underlying aim being that no one ruler should be able to secure complete domination.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/barkiaroq'
          }
        },
        {
          id: 'q5',
          text: 'The sultan was driven to desperate expedients to raise money for his armies, including, reportedly, the confiscation of private property for eqṭāʿsand, when his fortunes were especially low, the employment of Ismaʿili troops in his forces, leading to accusations that Barkīāroq personally favored them.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/barkiaroq'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The seeds of the trend toward decentralization and loosening of the fabric of the Great Saljuq empire had already been sown in his father’s time; and Barkīāroq’s sultanate is indeed notable for the beginnings of the Turkman atabegates and principalities which later were a feature of the lands from Kermān to Anatolia and Syria.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/barkiaroq'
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
            value: { d: '1104' },
            cites: [
              {
                source: 'iranica-bosworth-barkiaroq',
                loc: { section: 'BARKĪĀROQ', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'By 497/1104, war-weary and already ill, Barkīāroq, although in control of western and central Iran and Iraq, agreed to a division of power with Moḥammad, who was to have northwestern Iran, Jazīra, and Syria, while Sanjar was to remain in Khorasan acknowledging only Moḥammad as his overlord.',
        lang: 'en',
        cite: { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '3' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/barkiaroq'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Investiture_scene_of_Muhammad_I_Tapar.jpg/1280px-Investiture_scene_of_Muhammad_I_Tapar.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Investiture_scene_of_Muhammad_I_Tapar.jpg',
    credit: { institution: 'Jāmiʿ al-tawārīkh (Rashid al-Din)' },
    license: { id: 'public-domain' }
  }
})
