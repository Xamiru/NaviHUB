import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'tughril-enters-baghdad',
  names: [
    { text: 'Tughril Beg enters Baghdad', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'occupation',
  start: {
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
  regions: ['mena', 'iran'],
  prominence: 1,
  places: [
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
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:abbasid-caliphate',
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
      name: 'al-Qāʾem',
      role: 'head-of-state',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '17' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:seljuk-conquest-of-iran',
      rel: 'caused-by',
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
          text: 'By the time Töḡrel triumphantly entered Baghdad on 18 December 1055, he was the master of nearly all of the lands of Sasanian Iran.',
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
          text: 'The Buyid rule is marked by never-ending conflicts among the descendents of the three founding brothers and their wars with their rivals: the Samanids, the Ghaznavids, the later Saffarids as well as other local warlords and the enemies of the caliphate such as the Hamdanids of Syria in northern Iraq.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '21' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        },
        {
          id: 'q3',
          text: 'Such conflicts eventually weakened them, so that the Sunnite Saljuqs had little difficulty in defeating and putting an end to their rule in Baghdad when they entered it in 1055.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '21' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'Tugrul forced the caliph (the spiritual leader of Islam) to recognize him as sultan, or temporal leader, in Persia and Mesopotamia.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q5',
          text: 'After nearly 200 years since the rise of the Saffarids in 861, this was the first time that all of Persia and its dependencies came under a single and powerful rule which did not dissipate and disband after a single generation.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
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
            value: { d: '1055' },
            cites: [
              {
                source: 'loc-iran-country-study-1987',
                loc: { section: 'Islamic Conquest', para: '11' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'In 1055 the caliph in Baghdad gave Tughril Beg robes, gifts, and the title King of the East.',
        lang: 'en',
        cite: {
          source: 'loc-iran-country-study-1987',
          loc: { section: 'Islamic Conquest', para: '11' }
        },
        provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/iran/9.htm' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Miniature_depicting_Seljuk_Sultan_Tugrul_Bey_sitting_on_his_throne._Topkap%C4%B1_Saray%C4%B1_M%C3%BCzesi_1653-3_%28304_B%29.jpg/1280px-Miniature_depicting_Seljuk_Sultan_Tugrul_Bey_sitting_on_his_throne._Topkap%C4%B1_Saray%C4%B1_M%C3%BCzesi_1653-3_%28304_B%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Miniature_depicting_Seljuk_Sultan_Tugrul_Bey_sitting_on_his_throne._Topkap%C4%B1_Saray%C4%B1_M%C3%BCzesi_1653-3_(304_B).jpg',
    credit: { institution: 'Topkapı Palace Museum' },
    license: { id: 'public-domain' }
  }
})
