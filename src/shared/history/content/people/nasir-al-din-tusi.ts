import { definePerson } from '../../schema'

export default definePerson({
  id: 'nasir-al-din-tusi',
  names: [
    { text: 'Nasir al-Din al-Tusi', lang: 'en', role: 'primary' },
    {
      text: 'Naṣir-al-Din Ṭusi',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
        }
      ]
    },
    { text: 'نصیرالدین طوسی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1201-02-17' },
        cites: [
          {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1274-06-25' },
        cites: [
          {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
          }
        ]
      }
    ]
  },
  bornIn: {
    ref: 'place:tus',
    cites: [
      {
        source: 'iranica-lane-tusi-nasir-al-din-biography',
        loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
      }
    ]
  },
  diedIn: {
    ref: 'place:baghdad',
    cites: [
      {
        source: 'iranica-lane-tusi-nasir-al-din-biography',
        loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['scholar', 'scientist'],
  offices: [
    {
      title: 'Vizier of Hülegü Khan',
      polity: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Nasir_al-Din_al-Tusi_at_observatory.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Nasir_al-Din_al-Tusi_at_observatory.jpg',
    credit: { institution: 'Saudi Aramco World' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Abu Jaʿfar Moḥammad Ḵᵛāja Naṣir-al-Din Ṭusi (b. Ṭus, 11 Jomādā I 597/17 February 1201; d. Baghdad, 18 Ḏu’l-Ḥejja 672/25 June 1274), was a philosopher, physician, astronomer, vizier of the founder of the Il-Khanid dynasty, Hulāgu (Hülegü) Khan (r. 1256-65), and the chronographer of the succeeding Il-Khan, Abaqa (r. 1265-82).',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Ṭusi claims that Hülegü had him “brought forth from that place (Alamut) and ordered me to observe the stars”',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        },
        {
          id: 'q3',
          text: 'The early death of Möngke removed the necessity of Ṭusi’s dispatch to China and, in recognition of his services in procuring the relatively peaceful submission of the Ismaʿilis and his advice to Hülegü on the overthrow of the last ʿAbbasid caliph, al-Moʿtaṣem Be’llāh (r. 1242-58), the Il-khan awarded him the libraries of Iraq and of the Ismaʿilis and the proceeds of some of Baghdad waqfs to finance an observatory (raṣad-ḵāna) and a seat of learning in the Mongols’ new capital at Marāḡa.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        },
        {
          id: 'q4',
          text: 'In addition to his duties regarding the observatory (raṣad-ḵāna), Ṭusi, already sixty years old by 1259, was entrusted with the administration of the religious endowments and foundations (waqf) and the finances of the new kingdom.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        },
        {
          id: 'q5',
          text: 'Ṭusi was a towering contemporary of the Jovaynis (see ʿALĀʾ-AL-DIN JOVAYNI and ṢĀḤEB DIVĀN JOVAYNI), revered more for his intellectual prowess than for his considerable political influence, who slid, seemingly without difficulty, from being a student in Nishapur under the rule of the Khwarazmshahs to service with the Ismaʿili warlords of Qohestān, through elevation to the court of the Neẓāri Imam, ʿAlāʾ-al-Din Moḥammad III, in his fortified eyries of Alamut and Maymundez, and lastly to an honored and very influential position in the inner sanctum of Hulāgu Khan’s government',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        }
      ]
    },
    {
      kind: 'works',
      quotes: [
        {
          id: 'q6',
          text: 'Rawżat al-taslim, composed at Alamut and completed in 1243, is Ṭusi’s major Ismaʿili work.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '24' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        },
        {
          id: 'q7',
          text: 'The Zij al-ilḵāni is the one major literary work that remains from this period and provides a unique insight to his life and work at the seat of learning that he could call his own.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        },
        {
          id: 'q8',
          text: 'The Zij al-ilḵāni retained its position as the most popular astrological table for at least two hundred years.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q9',
          text: 'Ṭusi ended his days in Baghdad, where he had moved along with many of his pupils and followers some months before his death, and at his request he was buried near the tomb of the seventh Shiʿite Imam Musā al-Kāẓem (d. 183/799).',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        }
      ]
    }
  ]
})
