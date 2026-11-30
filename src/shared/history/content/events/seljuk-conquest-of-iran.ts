import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'seljuk-conquest-of-iran',
  names: [
    { text: 'Seljuk conquest of Iran', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1040' },
        cites: [
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '2' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1055-12-18' },
        cites: [
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 2,
  places: [
    {
      ref: 'place:nishapur',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '3' }
        }
      ]
    },
    {
      ref: 'place:rayy',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
        }
      ]
    },
    {
      ref: 'place:baghdad',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '2' }
        }
      ]
    },
    {
      ref: 'polity:ghaznavid-empire',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:tughril',
      role: 'leader',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
        }
      ]
    },
    {
      ref: 'person:chaghri-beg',
      role: 'commander',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '4' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-dandanqan',
      rel: 'preceded-by',
      cites: [
        { source: 'iranica-bosworth-dandanqan', loc: { section: 'DANDĀNQĀN', para: '3' } }
      ]
    },
    {
      ref: 'event:tughril-enters-baghdad',
      rel: 'led-to',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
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
          text: 'The Saljuqids, who had championed the cause of Sunnite Islam, thereby ingratiating themselves with the orthodox Muslims, were able to defeat the Deylamite Kākuyids, capturing Ray, Qazvin, and Hamadān, and bringing down the Kurdish rulers of the Jebāl and advancing as far west as Ḥolwān and Ḵānaqayn.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Towards the end of Maḥmūd’s reign they reached the northern fringes of Khorasan and began raiding the towns and oases of the province, pasturing their flocks on agricultural lands, devastating the countryside and disrupting the caravan traffic across Khorasan',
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
          text: 'But most serious for the stability of the empire was the appearance of the Oḡuz Turks or Turkmen, led by members of the Saljuq family.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'A series of back and forth battles with the Buyids and rulers of Kurdistan, Azarbaijan, and Armenia ensued; and, although the Saljuqids occasionally suffered reverses, in the end their ambition, tenacity, and ruthlessness secured for them all of Persia and Caucasus.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        },
        {
          id: 'q5',
          text: 'Then the Seljuk family led Turks into the western part of the region, conquering the Ghaznavid territory of Khorazm (also spelled Khorezm and Khwarazm).',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'Mawarannahr', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/uzbekistan/3.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1038' },
            cites: [
              {
                source: 'iranica-bosworth-cagri-beg-dawud',
                loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'In 428/1036-37 the town of Marv admitted Čaḡrī as local governor, and in the spring of 429/1038 Ṭoḡrel was temporarily in control of Nīšāpūr',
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
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Seljuk_Empire_correct_locator_map.png/1280px-Seljuk_Empire_correct_locator_map.png',
    page: 'https://commons.wikimedia.org/wiki/File:Seljuk_Empire_correct_locator_map.png',
    credit: { creator: 'MapMaster; William Shepherd' },
    license: { id: 'public-domain' }
  }
})
