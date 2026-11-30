import { definePerson } from '../../schema'

export default definePerson({
  id: 'hasan-sabbah',
  names: [
    { text: 'Hasan-i Sabbah', lang: 'en', role: 'primary' },
    {
      text: 'Ḥasan Ṣabbāḥ',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '1' } }
      ]
    },
    {
      text: 'Sayyednā',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '1' } }
      ]
    },
    { text: 'حسن صباح', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1050', notAfter: '1059' },
        cites: [
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1124-06-12' },
        cites: [
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '15' }
          },
          {
            source: 'loc-name-authority-hasan-i-sabbah',
            loc: { section: 'Ḥasan ibn al-Ṣabbāḥ, -1124' }
          }
        ]
      }
    ]
  },
  diedIn: {
    ref: 'place:alamut',
    cites: [
      { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '1' } }
    ]
  },
  regions: ['iran'],
  roles: ['cleric', 'revolutionary'],
  offices: [
    {
      title: 'Leader of the Nizari Ismaili state at Alamut',
      polity: 'polity:nizari-ismaili-state',
      start: {
        alts: [
          {
            value: { d: '1090' },
            cites: [
              {
                source: 'iranica-daftary-hasan-sabbah',
                loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1124-06-12' },
            cites: [
              {
                source: 'iranica-daftary-hasan-sabbah',
                loc: { section: 'ḤASAN ṢABBĀḤ', para: '15' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-daftary-hasan-sabbah', loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' } },
        {
          source: 'iranica-daftary-hasan-sabbah',
          loc: { section: 'ḤASAN ṢABBĀḤ', para: '15' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Hassan-i_Sabbah-1.jpg/1280px-Hassan-i_Sabbah-1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Hassan-i_Sabbah-1.jpg',
    credit: { institution: 'Bibliothèque nationale de France' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'An organizer and a political strategist of the highest caliber, Ḥasan Ṣabbāḥ was at the same time a trained theologian.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Ḥasan Ṣabbāḥ was born in Qom into a Twelver Shiʿite family.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q3',
          text: 'In 467/1074-75, Ḥasan accompanied Ebn ʿAṭṭāš to Isfahan, the secret headquarters of the Ismaʿili daʿwa in Persia, where he stayed until 469/1076-77, when, on instructions from Ebn ʿAṭṭāš, he left for Cairo to further his Ismaʿili education.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q4',
          text: 'He returned to Isfahan in Ḏu’l-ḥejja 473/June 1081.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q5',
          text: 'Ḥasan’s subsequent travels over several years in the service of the daʿwa and to evaluate the military strength of the Saljuqs were limited to different localities in Persia.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q6',
          text: 'After firmly establishing himself at Alamut, Ḥasan extended his influence in the region by winning more converts, taking over more strongholds in Rudbār, and building new fortresses wherever he found a suitable location.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q7',
          text: 'As an Ismaʿili Shiʿite, he could not have tolerated the ardently Sunni Saljuq Turks’ attacks on Shiʿism and their aim to uproot the Fatimid caliphate.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q8',
          text: 'He is famed for his decision to use assassination as an effective technique of struggle against the decentralized Saljuq opposition with its vastly superior military strength.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q9',
          text: 'Ḥasan Ṣabbāḥ had now in effect founded an independent Nezāri Ismaʿili daʿwa, and his decision to support Nezār’s cause was endorsed by all the Ismaʿilis of Persia and Iraq, who came to be known as the Nezāriya.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q10',
          text: 'When he sensed that he was reaching the end of his life, Ḥasan summoned Kiā Bozorg-Omid, his capable lieutenant at Lammasar, and designated him as his successor in Alamut.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '15' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        },
        {
          id: 'q11',
          text: 'Ḥasan Ṣabbāḥ’s mausoleum was regularly visited as a shrine by the Nezāri Ismaʿilis until it was demolished by the Mongols in 654/1256.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '15' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
          }
        }
      ]
    }
  ]
})
