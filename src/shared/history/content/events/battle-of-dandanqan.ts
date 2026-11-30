import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-dandanqan',
  names: [
    { text: 'Battle of Dandanqan', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1040-05-23' },
        cites: [
          { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:dandanqan',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '1' } }
      ]
    },
    {
      ref: 'place:merv',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '1' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ghaznavid-empire',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
      ]
    },
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
      ]
    }
  ],
  sides: [
    {
      key: 'seljuks',
      name: 'Saljuq Turkmen',
      polity: 'polity:great-seljuk-empire',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
      ]
    },
    {
      key: 'ghaznavids',
      name: 'Ghaznavid army',
      polity: 'polity:ghaznavid-empire',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:tughril',
      role: 'commander',
      side: 'seljuks',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
      ]
    },
    {
      ref: 'person:chaghri-beg',
      role: 'commander',
      side: 'seljuks',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
      ]
    },
    {
      ref: 'person:masud-i-of-ghazni',
      role: 'leader',
      side: 'ghaznavids',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:seljuk-conquest-of-iran',
      rel: 'led-to',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '3' } }
      ]
    },
    {
      ref: 'event:ghaznavid-loss-of-khorasan-and-the-indian-rump',
      rel: 'led-to',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '4' }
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
          text: 'On 8 Ramażān 431/23 May 1040, in the desert outside Dandānqān, a force of some 16,000 Turkmen led by the Saljuq brothers Ṭoḡrel Beg and Čaḡrī Beg, defeated a heavily armed Ghaznavid army under Sultan Masʿūd I (421-32/1030-41), whose fighting efficiency had been badly impaired by famine and drought conditions in the region.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/dandanqan'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Ghaznavid vassal principalities on the upper Oxus, Ḵottal and Čāḡānīān, were harried by Qarakhanid raiders, and by 425/1034 the outlying province of Ḵᵛārazm had slipped from Ghaznavid control.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q3',
          text: 'Sultan Masʿūd b. Maḥmūd, who was preoccupied in India, was forced to grant the Saljuqs this foothold within his dominions, giving their chiefs official recognition as local governors.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/cagri-beg'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'The victory opened up all Khorasan to the Saljuqs and ended Ghaznavid dominion there',
          lang: 'en',
          cite: { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/dandanqan'
          }
        },
        {
          id: 'q5',
          text: 'The whole of Khorasan and the lands further west were now lost to Masʿūd, and the Oḡuz moved into northern Persia to lay the foundations there for the Great Seljuq sultanate of Persia and Iraq.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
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
            value: { d: '1036', notAfter: '1037' },
            cites: [
              {
                source: 'iranica-bosworth-ghaznavids',
                loc: { section: 'GHAZNAVIDS', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'By 427-28/1036-37 major cities like Marv, Ray, and Nīšāpūr were opening their gates to the Oḡuz, despairing of ever receiving adequate protection from the sultan.',
        lang: 'en',
        cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/ghaznavids'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1040' },
            cites: [
              {
                source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
                loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '13' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Masʿud was decisively defeated in 1040 and had to withdraw to his capital Ḡaznin.',
        lang: 'en',
        cite: {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '13' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Mas%27udIGhaznavidCoin.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Mas%27udIGhaznavidCoin.jpg',
    credit: { institution: 'Classical Numismatic Group' },
    license: { id: 'public-domain' }
  }
})
