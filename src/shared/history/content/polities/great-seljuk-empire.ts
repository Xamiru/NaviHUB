import { definePolity } from '../../schema'

export default definePolity({
  id: 'great-seljuk-empire',
  names: [
    { text: 'Great Seljuk Empire', lang: 'en', role: 'primary' },
    {
      text: 'Great Saljuqs',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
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
        value: { d: '1194' },
        cites: [
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena', 'russia-central-asia'],
  prominence: 1,
  cshapes: [
    { set: 'early', code: 3708094 }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Map_of_the_Seljuk_Empire_%281092%29.png/1280px-Map_of_the_Seljuk_Empire_%281092%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Seljuk_Empire_(1092).png',
    credit: { creator: 'Ktrinko; MapMaster' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Several Samanid cities had been lost to another Turkish group, the Seljuks, a clan of the Oghuz (or Ghuzz) Turks, who lived north of the Oxus River (present-day Amu Darya).',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Islamic Conquest', para: '11' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/iran/9.htm' }
        },
        {
          id: 'q2',
          text: 'Attracted by the wealth of Central Asia as were earlier groups, the Seljuks dominated a wide area from Asia Minor to the western sections of Mawarannahr, in Afghanistan, Iran, and Iraq in the eleventh century.',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'Mawarannahr', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/uzbekistan/3.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'A Turkic nomadic people called Oḡuz (Ḡozz in Arabic and Persian sources) began to penetrate into the regions south of Oxus during the early Ghaznavid period.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        },
        {
          id: 'q4',
          text: 'They were led by the brothers Töḡrel, Čaḡri, and Yināl, the grandsons of Saljuq, whose clan had assumed the leadership of the incomers.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        },
        {
          id: 'q5',
          text: 'Split by dissension among the tribes, one branch of the Oguz, led by descendants of Seljuk, moved west and entered service with the Abbasid caliphs of Baghdad.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q6',
          text: 'Töḡrel (1040-63) was followed by his nephew Alp Arslān',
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
        },
        {
          id: 'q7',
          text: 'Čaḡrī Beg does not appear to have been subordinate to Ṭoḡrel in all respects, and thus it may not be correct to speak of a united Saljuq empire under the first sultan; in this sense, Alp Arslān is the first certain ruler of a united empire.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q8',
          text: 'In his lifetime the realm of the Saljuqids was extended from the Jaxartes in the east to the shores of the Black Sea in the west.',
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
        },
        {
          id: 'q9',
          text: 'He captured Ḵottalān in the upper Oxus valley, conquered Abḵāzia, and made Georgia a tributary, and he secured Toḵārestan and Čaḡāniān in the east.',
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
        },
        {
          id: 'q10',
          text: 'The Saljuqs made several incursions into the Qara-khanid lands in the 1060s and 1070s, and in 1089 the Saljuq Sultan Malek-šāh marched into Transoxania, apparently at the request of the local ulema.',
          lang: 'en',
          cite: { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ilak-khanids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q11',
          text: 'The Seljuk Empire then split into states ruled by various local Turkic and Iranian rulers.',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'Mawarannahr', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/uzbekistan/3.htm' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q13',
          text: 'The culture and intellectual life of the region continued unaffected by such political changes, however.',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'Mawarannahr', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/uzbekistan/3.htm' }
        }
      ]
    }
  ]
})
