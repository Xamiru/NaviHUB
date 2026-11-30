import { definePerson } from '../../schema'

export default definePerson({
  id: 'abaqa-khan',
  names: [
    { text: 'Abaqa Khan', lang: 'en', role: 'primary' },
    {
      text: 'Abaqa',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '1' } }
      ]
    },
    { text: 'اباقا خان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  family: [
    {
      person: 'person:hulegu',
      rel: 'parent',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '1' } }
      ]
    },
    {
      person: 'person:arghun-khan',
      rel: 'child',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '7' } }
      ]
    },
    {
      person: 'person:ahmad-tegudar',
      rel: 'sibling',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '8' }
        }
      ]
    }
  ],
  born: {
    alts: [
      {
        value: { d: '1234-02' },
        cites: [
          { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '1' } }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1282-04-01' },
        cites: [
          { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '7' } }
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
            value: { d: '1265' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '7' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1282-04-01' },
            cites: [
              { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '7' } }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '7' }
        },
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '7' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/53/AbaqaEnthroned.png',
    page: 'https://commons.wikimedia.org/wiki/File:AbaqaEnthroned.png',
    credit: { institution: 'Bibliothèque nationale de France', creator: 'Sayf al-Vâhidî' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ABAQA (or ABAḠA, “paternal uncle” in Mongolian; ABĀQĀ in Persian and Arabic), eldest son and first successor of the Il-khan Hülegü (Hūlāgū).',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Summoned back to Azarbaijan, he was elected to the khanate, after a half-hearted attempt by his younger brother Yošmut to secure his own succession, and enthroned on 3 Ramażān/19 June on the shores of the Čaḡan Naʾur, the present-day Tuzlu Göl near Arāk.',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        },
        {
          id: 'q3',
          text: 'Internally, Abaqa’s task was to consolidate the hold on Iran established by his father, at whose death the Mongols controlled in practical terms only the northern regions of the country and exercised a vague suzerainty over the south and east.',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '4' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        },
        {
          id: 'q4',
          text: 'For the whole of the reign the office of ṣāḥeb-dīvān was held by Šams-al-dīn Moḥammad Jovaynī',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '5' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q5',
          text: 'Abaqa’s initiatives against his other principal enemies, the Mamluks of Egypt, who had been steadily gaining ground in Syria, were less successful, perhaps in part because characterized by less energy that he displayed in the east.',
          lang: 'en',
          cite: { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '3' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/abaqa' }
        }
      ]
    }
  ]
})
