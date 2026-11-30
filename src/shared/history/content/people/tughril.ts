import { definePerson } from '../../schema'

export default definePerson({
  id: 'tughril',
  names: [
    { text: 'Tughril Beg', lang: 'en', role: 'primary' },
    {
      text: 'Tugrul Bey',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '5' }
        }
      ]
    },
    {
      text: 'Ṭoḡrel Beg',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '1' }
        }
      ]
    },
    { text: 'طغرل بیگ', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  family: [
    {
      person: 'person:chaghri-beg',
      rel: 'sibling',
      cites: [
        {
          source: 'iranica-bosworth-cagri-beg-dawud',
          loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '1' }
        }
      ]
    }
  ],
  born: {
    alts: [
      {
        value: { d: '0993', approx: true },
        cites: [
          {
            source: 'loc-name-authority-toghril-beg',
            loc: { section: 'Toghrı̂l Beg, Sultan of the Seljuks, approximately 993-1063' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1063-09-04' },
        cites: [
          { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '2' } }
        ]
      }
    ]
  },
  diedIn: {
    ref: 'place:rayy',
    cites: [
      { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '2' } }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Sultan of the Great Seljuks',
      polity: 'polity:great-seljuk-empire',
      start: {
        alts: [
          {
            value: { d: '1040' },
            cites: [
              {
                source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
                loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '6' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1063' },
            cites: [
              {
                source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
                loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '6' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '6' }
        },
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '5' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Seljuk_Sultan_Tugrul_Bey_sitting_on_his_throne._Topkap%C4%B1_Saray%C4%B1_M%C3%BCzesi_1653-3_%28304_B%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Seljuk_Sultan_Tugrul_Bey_sitting_on_his_throne._Topkap%C4%B1_Saray%C4%B1_M%C3%BCzesi_1653-3_(304_B).jpg',
    credit: { institution: 'Topkapı Palace Museum' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Töḡrel, an able general, who proclaimed himself Sultan in 1038, began a systematic conquest of the various provinces of Persia and Transoxiana, wrenching Chorasmia from its Ghaznavid governor and securing the submission of the Ziyrids in Gorgān.',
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
          id: 'q2',
          text: 'He had his title of Sultan confirmed by the caliph, and he now became the caliph’s protector, freeing the caliphate from the bond of Shiʿite Buyids.',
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
      kind: 'death',
      quotes: [
        {
          id: 'q3',
          text: 'Contrary to what some of the late sources say, Ṭoḡrel chose Čaḡrī Beg’s son Solaymān as his successor; when he died at Ray on 8 Ramażān 455/4 September 1063 his vizier, ʿAmīd-al-molk Kondorī, proclaimed Solaymān sultan.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q4',
          text: 'It is difficult to account for the fact that Ṭoḡrel before his death in 455/1063, in spite of Alp Arslān’s strong position, named as his successor Solaymān, another of Čaḡrī sons who was a virtual nonentity.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-cagri-beg-dawud',
            loc: { section: 'ČAḠRĪ BEG DĀWŪD', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/cagri-beg'
          }
        }
      ]
    }
  ]
})
