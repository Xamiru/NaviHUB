import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'execution-of-rashid-al-din',
  names: [
    { text: 'Execution of Rashid al-Din', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1318-07' },
        cites: [
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
          },
          {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:rashid-al-din',
      role: 'victim',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
        }
      ]
    },
    {
      name: 'Tāǰ-al-dīn ʿAlīšāh',
      role: 'perpetrator',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
        }
      ]
    },
    {
      ref: 'person:amir-chupan',
      role: 'participant',
      cites: [
        { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '5' } }
      ]
    },
    {
      ref: 'person:abu-said-bahadur-khan',
      role: 'leader',
      cites: [
        {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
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
          text: 'The early years of Abū Saʿīd’s reign witnessed the downfall of the great historian and statesman Rašīd-al-dīn Fażlallāh, who had been joint vizier with Tāǰ-al-dīn ʿAlīšāh since Öljeitü’s time but had finally succumbed to the tireless intrigues of his colleague and rival.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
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
          text: 'In the interest of preserving Mongol lore and the knowledge of their history, Ḡāzān had his vizier Rašīd-al-Dīn commence work on a history of Čengīz Khan and his successors.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'Among the first events of this period was Čobān’s desertion of the vizier Rašīd-al-Dīn, a former friend and associate, whom Čobān had persuaded to reenter political life much against Rašīd-al-Dīn’s better judgment.',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '5' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1318-07' },
            cites: [
              {
                source: 'iranica-jackson-abu-said-bahador-khan',
                loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'After a temporary disgrace and retirement, from which he had been recalled through the efforts of Čoban, Rašīd-al-dīn was tried by the amīr-e olūs for having allegedly poisoned the Il-khan’s father and was put to death in Jomādā I, 718/July, 1318.',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-abu-said-bahador-khan',
          loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '4' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Rashid_al-Din_Tabib_-_Jami_al-Tawarikh%2C_f.45v_detail_-_c._1306-15.png/1280px-Rashid_al-Din_Tabib_-_Jami_al-Tawarikh%2C_f.45v_detail_-_c._1306-15.png',
    page: 'https://commons.wikimedia.org/wiki/File:Rashid_al-Din_Tabib_-_Jami_al-Tawarikh,_f.45v_detail_-_c._1306-15.png',
    credit: { institution: 'University of Edinburgh' },
    license: { id: 'public-domain' }
  }
})
