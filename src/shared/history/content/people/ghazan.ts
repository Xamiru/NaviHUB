import { definePerson } from '../../schema'

export default definePerson({
  id: 'ghazan',
  names: [
    { text: 'Ghazan', lang: 'en', role: 'primary' },
    {
      text: 'Ḡāzān Khan',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
        }
      ]
    },
    { text: 'غازان خان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1271-11-05' },
        cites: [
          {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1304-05-17' },
        cites: [
          {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Il-khan',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1295' },
            cites: [
              {
                source: 'iranica-amitai-gazan-khan',
                loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1304' },
            cites: [
              {
                source: 'iranica-amitai-gazan-khan',
                loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
        },
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '11' }
        }
      ]
    }
  ],
  family: [
    {
      person: 'person:arghun-khan',
      rel: 'parent',
      cites: [
        {
          source: 'iranica-amitai-gazan-khan',
          loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Ghazan_with_wife_at_his_court.jpg/1280px-Ghazan_with_wife_at_his_court.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Ghazan_with_wife_at_his_court.jpg',
    credit: { institution: 'Hachette, Atlas Histoire de l\'Humanité (1989)' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ḠĀZĀN KHAN, MAḤMŪD (b. 29 Rabīʿ I 670/5 November 1271; d. 11 Šawwāl 703/17 May 1304), the oldest son of Arḡūn Khan and his eventual successor as the seventh Il-khanid ruler of Persia (r. 694-703/1295-1304).',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Following his father’s accession in 683/1284, he was appointed governor of the eastern provinces, i.e., Khorasan, Māzandarān, Qūmes and Ray, a position which he continued to hold under his uncle Gayḵātū, who gained the throne in 690/1291.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'An invasion of Syria at the end of 1299 led to the Mongol victory at the Wādi al-Ḵaznadār near Homs; this is the one significant Il-khanid success in a field battle against their Mamluk enemies in the sixty-odd years of the war between the two regional powers.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q4',
          text: 'In April 1302, he wrote to Pope Boniface VIII; it appears that an earlier order (yarliḡ) had been issued, which might well have been a detailed plan for a joint Mongol-Frankish campaign',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q5',
          text: 'The Armenian Hetʿum (p. 195), who accompanied him into Syria in 1299-1300, describes him as small and of ugly appearance, in spite of his virtue and prowess; the Mamluk historians, however, write that he was of medium build and handsome. These same last-mentioned writers state that Ḡāzān died as a result of a poison administered by his wife Boloḡān Ḵātūn. Modern writers (Spuler, p. 89, n. 79; Melville, in EIr IV, p. 339) are correct to doubt the credibility of this evidence; it appears that the Il–khan’s death was brought about by natural causes, although the long-term effects of heavy alcoholic consumption may have also played their part.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q6',
          text: 'The impression gained is that of a most impressive and multi-faceted personality: a decisive and forceful leader who also possessed a deep and wide-ranging intellect.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        }
      ]
    }
  ]
})
