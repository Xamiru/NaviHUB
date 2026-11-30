import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'jalayirid-rule-in-baghdad-and-tabriz',
  names: [
    { text: 'Jalayirid rule in Baghdad and Tabriz', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1336' },
        cites: [
          { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1374-10-09' },
        cites: [
          { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '7' } }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  prominence: 3,
  places: [
    {
      ref: 'place:baghdad',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
      ]
    },
    {
      ref: 'place:tabriz',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '7' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:jalayirid-sultanate',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '1' } }
      ]
    },
    {
      ref: 'polity:chobanids',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:shaykh-hasan-buzurg',
      role: 'leader',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
      ]
    },
    {
      ref: 'person:shaykh-uways',
      role: 'leader',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } }
      ]
    },
    {
      ref: 'person:hasan-kuchak',
      role: 'participant',
      cites: [
        { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } }
      ]
    }
  ],
  related: [
    { ref: 'event:chobanid-rule-in-azerbaijan', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The amir (or noyan) Ilge (Ilkā), known as Köke (Kukā, ‘Blue’) Ilge, from whom the Jalayerids were descended, belonged to the Jalair (Jalāyer) tribe, which had occupied pasturelands along the River Onon in Mongolia prior to Genghiz (Čengiz) Khan’s time and produced several important military commanders during the Mongol era (Rašid-al-Din, Jāmeʿ al-tawāriḵ (Moscow), pp. 130-49, tr. Thackston, I, pp. 37-41; Tāriḵ-e Waṣṣāf, p. 423).',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In the chaos that followed the death of Abu Saʿid, the great amirs and provincial governors vied with one another for power.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'In the far west Šayḵ Ovays’s reign witnessed the first clashes with the rising power of the Qarā Qoyunlu Turkmens of the Diār Bakr region, from whose leader, Bayram ḵᵛāja, he wrested Mosul (al-Mawṣel) in 1365 or 1366',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'By this juncture western Iran lay under the shadow of the Central Asian conqueror Timur, who had welded together the forces of the Chaghatayid (q.v.) khanate in Transoxania and aspired to recreate Čengiz Khan’s empire',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        },
        {
          id: 'q6',
          text: 'But under Ḥosayn, whose government was dominated by the chief amir, ʿĀdel Āqā, decline swiftly set in.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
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
            value: { d: '1366', approx: true },
            cites: [
              {
                source: 'iranica-jackson-jalayerids',
                loc: { section: 'JALAYERIDS', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Several campaigns were required before Ovays enforced the submission of the Šarvānšāh Kāvus (1366-67), but thereafter the whole of Šarvān as far north as Darband remained obedient to him until his death, and he was able to install Kāvus’ compliant brother as ruler in 1372-73',
        lang: 'en',
        cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/jalayerids'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Coin_of_Sheykh_Hasan_Buzurg%2C_Baghdad_Year_755.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Coin_of_Sheykh_Hasan_Buzurg,_Baghdad_Year_755.jpg',
    credit: {
      institution: 'British Museum (Catalogue of Oriental Coins in the British Museum, vol. 6)'
    },
    license: { id: 'public-domain' }
  }
})
