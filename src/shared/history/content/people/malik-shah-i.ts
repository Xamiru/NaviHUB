import { definePerson } from '../../schema'

export default definePerson({
  id: 'malik-shah-i',
  names: [
    { text: 'Malik-Shah I', lang: 'en', role: 'primary' },
    {
      text: 'Malekšāh',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
        }
      ]
    },
    { text: 'ملکشاه', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  family: [
    {
      person: 'person:alp-arslan',
      rel: 'parent',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
        }
      ]
    }
  ],
  born: {
    alts: [
      {
        value: { d: '1055' },
        cites: [
          {
            source: 'loc-name-authority-malik-shah-i',
            loc: { section: 'Malik-Shāh, Sultan of the Seljuks, 1055-1092' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1092' },
        cites: [
          {
            source: 'loc-name-authority-malik-shah-i',
            loc: { section: 'Malik-Shāh, Sultan of the Seljuks, 1055-1092' }
          },
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '7' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Sultan of the Great Seljuks',
      polity: 'polity:great-seljuk-empire',
      start: {
        alts: [
          {
            value: { d: '1073' },
            cites: [
              {
                source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
                loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
              }
            ]
          },
          {
            value: { d: '1072' },
            cites: [
              {
                source: 'iranica-hamadani-khayyam-omar-i-life',
                loc: { section: 'KHAYYAM, OMAR i. LIFE', para: '5' }
              },
              {
                source: 'loc-iran-country-study-1987',
                loc: { section: 'Islamic Conquest', para: '11' }
              }
            ],
            heldBy: [
              { kind: 'organization', name: 'Library of Congress (country studies)' }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1092' },
            cites: [
              {
                source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
                loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
        },
        {
          source: 'iranica-hamadani-khayyam-omar-i-life',
          loc: { section: 'KHAYYAM, OMAR i. LIFE', para: '5' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Malik-Shah_I.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Malik-Shah_I.jpg',
    credit: { institution: 'Jāmiʿ al-tawārīkh (Rashid al-Din)' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Alp Arslān was succeeded by his son Malekšāh (1073-92).',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        },
        {
          id: 'q2',
          text: 'Their rule brought peace and prosperity to a country torn for more than two centuries by the ravages of military claimants of different stripes.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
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
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Another implicit indication of Neẓām-al-Molk’s non-partisan policies can be seen in the itinerary of his travels with Malekšāh in 1086, following the conquest of Syria and Iraq.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '22' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q4',
          text: 'In his obituary of Malekšāh, the Hanbali historian Ebn al-Jawzi (d. 1201) commented that the sultan spent his days hunting and drinking, while the affairs of the state were delegated to Neẓām-al-Molk',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        }
      ]
    }
  ]
})
