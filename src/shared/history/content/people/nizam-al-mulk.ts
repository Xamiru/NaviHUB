import { definePerson } from '../../schema'

export default definePerson({
  id: 'nizam-al-mulk',
  names: [
    { text: 'Nizam al-Mulk', lang: 'en', role: 'primary' },
    {
      text: 'Neẓām-al-Molk',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '2' }
        }
      ]
    },
    { text: 'نظام‌الملک', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1018' },
        cites: [
          {
            source: 'loc-name-authority-nizam-al-mulk',
            loc: { section: 'Niẓām al-Mulk, 1018-1092' }
          },
          {
            source: 'iranica-karamati-khayyam-omar-xv-as-astronomer',
            loc: { section: 'KHAYYAM, OMAR xv. AS ASTRONOMER', para: '2' }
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
            source: 'loc-name-authority-nizam-al-mulk',
            loc: { section: 'Niẓām al-Mulk, 1018-1092' }
          },
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '7' }
          }
        ]
      }
    ]
  },
  diedIn: {
    ref: 'place:isfahan',
    cites: [
      { source: 'iranica-yavari-nezam-al-molk', loc: { section: 'NEẒĀM-AL-MOLK', para: '2' } }
    ]
  },
  regions: ['iran'],
  roles: ['politician', 'scholar'],
  offices: [
    {
      title: 'Vizier of the Great Seljuks',
      polity: 'polity:great-seljuk-empire',
      end: {
        alts: [
          {
            value: { d: '1091' },
            cites: [
              {
                source: 'iranica-yavari-nezam-al-molk',
                loc: { section: 'NEẒĀM-AL-MOLK', para: '6' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '3' } },
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '6' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Nizam-al-mulk_Tomb_Stone.jpg/1280px-Nizam-al-mulk_Tomb_Stone.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Nizam-al-mulk_Tomb_Stone.jpg',
    credit: { creator: 'Abtin3rJ' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'One of Neẓām-al-Molk’s first diplomatic measures as vizier was to restore ties with the Abbasid caliphate.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        },
        {
          id: 'q2',
          text: 'Neẓām-al-Molk was Šāfeʿi in matters of jurisprudence and Ašʿari (Ashʿari) as regards to theology.',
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
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q3',
          text: 'The future vizier first gained employment in government service of the Ghaznavids in Khorasan.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '3' }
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
      kind: 'career',
      quotes: [
        {
          id: 'q4',
          text: 'Under his guidance, Saljuq policy veered away from doctrinal disputes and ideological rivalries.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '20' }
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
      kind: 'works',
      quotes: [
        {
          id: 'q5',
          text: 'Siar al-moluk maintains that good advice is the linchpin of successful kingship, and that the sultan cannot govern without a trusted councilor.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '7' }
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
          id: 'q6',
          text: 'Neẓām-al-Molk came to define, posthumously, the paradigm of the just, effective ruler.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '25' }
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
