import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'assassination-of-nizam-al-mulk',
  names: [
    { text: 'Assassination of Nizam al-Mulk', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'assassination',
  start: {
    alts: [
      {
        value: { d: '1092' },
        cites: [
          {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '7' }
          },
          {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '20' }
          },
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 1,
  places: [
    {
      ref: 'place:isfahan',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '2' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '10' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:nizam-al-mulk',
      role: 'victim',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '10' }
        }
      ]
    },
    {
      ref: 'person:malik-shah-i',
      role: 'leader',
      cites: [
        {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '10' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:seljuk-succession-war-1092-1105',
      rel: 'led-to',
      cites: [
        { source: 'iranica-bosworth-barkiaroq', loc: { section: 'BARKĪĀROQ', para: '1' } }
      ]
    },
    { ref: 'event:hasan-sabbah-seizes-alamut', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In 485/1092, major Saljuq expeditions were dispatched against the Ismaʿilis in both Rudbār and Qohestān, but these operations came to a halt later in the same year on the assassination of the all-powerful Saljuq vizier Neẓām-al-Molk, followed by Sultan Malek-šāh’s death a few weeks later.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '7' }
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
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Neẓām-al-Molk’s removal from office and subsequent assassination are mentioned in most historical sources.',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        },
        {
          id: 'q3',
          text: 'The sultan, fearful of his vizier’s reach and influence, sent a message to the vizier, asking if he considered himself a subordinate or an equal to the king',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
          }
        },
        {
          id: 'q4',
          text: 'Neẓām-al-Molk’s famous retort that the crown would go once the inkstand is removed (har gāh in dawāt bardāri, ān tāj bardārand) became proverbial',
          lang: 'en',
          cite: {
            source: 'iranica-yavari-nezam-al-molk',
            loc: { section: 'NEẒĀM-AL-MOLK', para: '10' }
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
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'Taking advantage of the prolonged disorder and the rivalries in the Saljuq camp after Malek-šāh’s demise, Ḥasan consolidated and extended his power in Rudbār, where he seized the strategically located fortress of Lammasar (Lanbasar) to the west of Alamut.',
          lang: 'en',
          cite: {
            source: 'iranica-daftary-hasan-sabbah',
            loc: { section: 'ḤASAN ṢABBĀḤ', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-sabbah'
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
            value: { d: '1092' },
            cites: [
              {
                source: 'iranica-yavari-nezam-al-molk',
                loc: { section: 'NEẒĀM-AL-MOLK', para: '2' }
              },
              {
                source: 'iranica-yavari-nezam-al-molk',
                loc: { section: 'NEẒĀM-AL-MOLK', para: '20' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Neẓām-al-Molk was born in Nawqān (Nawḡān), a village near Ṭus in Khorasan, and was assassinated in a hamlet outside Isfahan.',
        lang: 'en',
        cite: {
          source: 'iranica-yavari-nezam-al-molk',
          loc: { section: 'NEẒĀM-AL-MOLK', para: '2' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/nezam-al-molk'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Nizam-al-mulk_Tomb_Stone.jpg/1280px-Nizam-al-mulk_Tomb_Stone.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Nizam-al-mulk_Tomb_Stone.jpg',
    credit: { creator: 'Abtin3rJ' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
