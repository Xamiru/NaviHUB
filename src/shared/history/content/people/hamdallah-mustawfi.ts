import { definePerson } from '../../schema'

export default definePerson({
  id: 'hamdallah-mustawfi',
  names: [
    { text: 'Hamdallah Mustawfi', lang: 'en', role: 'primary' },
    {
      text: 'Ḥamd-Allāh Mostawfi',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-hamd-allah-mostawfi',
          loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '1' }
        }
      ]
    },
    { text: 'حمدالله مستوفی', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1281', approx: true },
        cites: [
          {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1344', approx: true },
        cites: [
          {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '1' }
          },
          {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '5' }
          }
        ]
      }
    ]
  },
  bornIn: {
    ref: 'place:qazvin',
    cites: [
      {
        source: 'iranica-melville-hamd-allah-mostawfi',
        loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '1' }
      }
    ]
  },
  regions: ['iran'],
  roles: ['writer', 'scholar'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Hamdullah_al-Mustawfi_al-Qazwini_%28d._1339_AD%29%2C_Nuzhat_al-qulub.jpg/1280px-Hamdullah_al-Mustawfi_al-Qazwini_%28d._1339_AD%29%2C_Nuzhat_al-qulub.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Hamdullah_al-Mustawfi_al-Qazwini_(d._1339_AD),_Nuzhat_al-qulub.jpg',
    credit: { institution: 'Christie\'s' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ḤAMD-ALLĀH MOSTAWFI, historian and geographer of the Ilkhanid period (b. Qazvin, ca. 680/1281, d. ca. 744/1344).',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Mostawfi was descended from a family of Arab origin that had produced several governors of Qazvin in the 3rd/9th and 4th/10th centuries, and mostawfis (high-ranking financial auditors) from the Ghaznavid period onwards',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Mostawfi’s first completed work was his Tāriḵ-e gozida of 730/1330',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        },
        {
          id: 'q4',
          text: 'Mostawfi’s moralistic approach to history is more visible in his Ẓafar-nāma, a verse chronicle in about 75,000 bayts, completed after fifteen years’ effort in 735/1334, when the author was 55 (ff. 735vo-736ro).',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        },
        {
          id: 'q5',
          text: 'Mostawfi’s remaining, better-known work, Nozhat al-qolub, was completed before his Ḏayl-e Ẓafar-nāma, in the same interregnum after the death of Abu Saʿid',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        }
      ]
    },
    {
      kind: 'later-life',
      quotes: [
        {
          id: 'q6',
          text: 'Shaikh Ḥasan(-e) Bozorg’s withdrawal to Baghdad after this crisis brought Mostawfi’s employment to an end and he was torn between returning home and following most of the other servants of the divān to the apparent security of Southern Persia.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        },
        {
          id: 'q7',
          text: 'After much vacillation he was persuaded to seek preferment in Shiraz, but was bitterly disappointed by his reception at the court of the Injuʾid Amir Masʿud-Šāh.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q8',
          text: 'No more biographical information is recorded; the last date mentioned in the Ḏayl-e Ẓafar-nāma is Ḏu’l-qaʿda 744/Spring 1344, soon after which the chronicle breaks off uncompleted.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        },
        {
          id: 'q9',
          text: 'The date usually given for his death, 750/1350, is speculative.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q10',
          text: 'The success of Mostawfi’s works can partly be gauged by their circulation; the relative popularity of the Tāriḵ-e gozida and Nozhat al-qolub is shown by the number of extant manuscripts, around 60 and 70 respectively, of which about 20 of the Tāriḵ-e gozida date from the 15th century, but only a couple of the Nozhat al-qolub, which are mostly 17th century (rough estimate from data in Storey).',
          lang: 'en',
          cite: {
            source: 'iranica-melville-hamd-allah-mostawfi',
            loc: { section: 'ḤAMD-ALLĀH MOSTAWFI', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hamd-allah-mostawfi'
          }
        }
      ]
    }
  ]
})
