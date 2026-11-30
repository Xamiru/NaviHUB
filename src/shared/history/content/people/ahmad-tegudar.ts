import { definePerson } from '../../schema'

export default definePerson({
  id: 'ahmad-tegudar',
  names: [
    { text: 'Ahmad Tegüder', lang: 'en', role: 'primary' },
    {
      text: 'Aḥmad Takūdār',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-jackson-ahmad-takudar',
          loc: { section: 'AḤMAD TAKŪDĀR', para: '1' }
        }
      ]
    },
    { text: 'احمد تکودار', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1247', approx: true },
        cites: [
          {
            source: 'iranica-jackson-ahmad-takudar',
            loc: { section: 'AḤMAD TAKŪDĀR', para: '1' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1284-08-10' },
        cites: [
          {
            source: 'iranica-jackson-ahmad-takudar',
            loc: { section: 'AḤMAD TAKŪDĀR', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Il-khan',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1282-06-21' },
            cites: [
              {
                source: 'iranica-jackson-ahmad-takudar',
                loc: { section: 'AḤMAD TAKŪDĀR', para: '1' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1284-08-10' },
            cites: [
              {
                source: 'iranica-jackson-ahmad-takudar',
                loc: { section: 'AḤMAD TAKŪDĀR', para: '3' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-jackson-ahmad-takudar',
          loc: { section: 'AḤMAD TAKŪDĀR', para: '1' }
        },
        {
          source: 'iranica-jackson-ahmad-takudar',
          loc: { section: 'AḤMAD TAKŪDĀR', para: '3' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/The_war_of_two_Il-Khanid_rulers%2C_Arghun_Khan_vs._Sultan_Ahmad%2C_from_the_manuscript_of_Safvat_al-Safa_%28The_Quintessence_of_Purity%29%2C_Shiraz%2C_Iran%2C_dated_September_1582.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:The_war_of_two_Il-Khanid_rulers,_Arghun_Khan_vs._Sultan_Ahmad,_from_the_manuscript_of_Safvat_al-Safa_(The_Quintessence_of_Purity),_Shiraz,_Iran,_dated_September_1582.jpg',
    credit: { institution: 'Aga Khan Museum' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'AḤMAD TAKŪDĀR, third il-khan of Iran (r. 680-83/1282-84), seventh son of Hülegü (Hūlāgū), by Qūtūī Ḵātūn.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-ahmad-takudar',
            loc: { section: 'AḤMAD TAKŪDĀR', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ahmad-takudar'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'At the very beginning of Aḥmad’s reign the historian ʿAlāʾ-al-dīn Jovaynī, who had been on his way to stand trial at Hamadān when Abāqā died, was cleared of the charges against him and reinstated as governor of Baghdad, while his accuser Maǰd-al-molk was in turn condemned and put to death.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-ahmad-takudar',
            loc: { section: 'AḤMAD TAKŪDĀR', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ahmad-takudar'
          }
        },
        {
          id: 'q3',
          text: 'His short reign (1282-84) included a campaign to reinstate Islam as the official religion, negotiations with the Mamluks, and strife with Arḡun, son of Abaqa, which eventually led to Tegüder’s demise.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    }
  ]
})
