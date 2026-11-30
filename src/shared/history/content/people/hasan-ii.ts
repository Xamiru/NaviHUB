import { definePerson } from '../../schema'

export default definePerson({
  id: 'hasan-ii',
  names: [
    { text: 'Hasan II', lang: 'en', role: 'primary' },
    {
      text: 'Ḥasan II ʿalā Ḏekrehe’l-salām',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } }
      ]
    },
    { text: 'حسن علی ذکره‌السلام', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1126' },
        cites: [
          { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1166-01-09' },
        cites: [
          { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '5' } }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['cleric', 'monarch'],
  offices: [
    {
      title: 'Nezāri Ismaʿili Imam and ruler of Alamut',
      polity: 'polity:nizari-ismaili-state',
      start: {
        alts: [
          {
            value: { d: '1162-02-21' },
            cites: [
              { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1166-01-09' },
            cites: [
              { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '5' } }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Coin_of_Hassan_II_%28Nizari_Ismaili_Imam%29%2C_minted_in_Alamut.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Coin_of_Hassan_II_(Nizari_Ismaili_Imam),_minted_in_Alamut.jpg',
    credit: { institution: 'Classical Numismatic Group' },
    license: { id: 'cc-by-sa', version: '2.5', url: 'https://creativecommons.org/licenses/by-sa/2.5' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Born in 520/1126, Ḥasan II, whom the Nezāris call ʿalā Ḏekrehe’l-salām (on his mention be peace), succeeded to the leadership of the Nezāri Ismaʿili daʿwa and state on the death of the third ruler of Alamut, Moḥammad b. Bozorg-Omid on 4 Rabiʿ I 557/21 February 1162.',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        },
        {
          id: 'q2',
          text: 'ḤASAN II, ʿALĀ ḎEKREHE’L-SALĀM, Nezāri Ismaʿili Imam and the fourth ruler of Alamut (557-61/1162-66).',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q3',
          text: 'Ḥasan is said to have developed an early interest in learning Ismaʿili doctrines as well as studying philosophical and Sufi writings.',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q4',
          text: 'The ruler of Alamut had now also announced that, just as previously the Fatimid al-Mostanṣer had been God’s ḵalifa on earth, so now Ḥasan II himself was that ḵalifa.',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q5',
          text: 'On Sunday 6 Rabiʿ I 561/9 January 1166, Ḥasan II ʿalā Ḏekrehe’l-salām was stabbed to death in the castle of Lammasar (Lanbasar; west of Alamut) by Ḥasan b. Nā-māvar, a brother-in-law who opposed his new policies.',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q6',
          text: 'Ḥasan’s son and successor, Nur-al-Din Moḥammad, devoted his own long reign (561-607/1166-1210) to a systematic elaboration of the doctrine of the qiāma.',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    }
  ]
})
