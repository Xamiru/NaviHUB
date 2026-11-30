import { definePerson } from '../../schema'

export default definePerson({
  id: 'arghun-khan',
  names: [
    { text: 'Arghun Khan', lang: 'en', role: 'primary' },
    {
      text: 'Arḡun',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
        }
      ]
    },
    { text: 'ارغون خان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  family: [
    {
      person: 'person:abaqa-khan',
      rel: 'parent',
      cites: [
        { source: 'iranica-jackson-abaqa', loc: { section: 'ABAQA', para: '7' } },
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '8' }
        }
      ]
    }
  ],
  regions: ['iran'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Il-khan',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1284' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1291' },
            cites: [
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ArghunEnthroned.png',
    page: 'https://commons.wikimedia.org/wiki/File:ArghunEnthroned.png',
    credit: { institution: 'Bibliothèque nationale de France', creator: 'Sayf al-Vâhidî' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Arḡun’s reign (1284-91), began with the final deposition and execution of Šams-al-Din Jovayni and his replacement by a Mongol officer, Buqa, who in turn served three years before his elimination.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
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
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Twice, in 1288 and 1290, Arḡun took to the field to meet invasions (or perhaps large-scale raids) from the Golden Horde into the Caucasus; in both cases the invaders were repulsed.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'Arḡūn himself early retired to Khorasan, where he had been viceroy during his father’s last years, but spent the winter of 681/1282-83 in Baghdad, reviving the charges against ʿAlāʾ-al-dīn Jovaynī in a series of proceedings which caused that statesman to suffer a fatal stroke when he heard the news.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-ahmad-takudar',
            loc: { section: 'AḤMAD TAKŪDĀR', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/ahmad-takudar'
          }
        },
        {
          id: 'q4',
          text: 'Arḡun launched no major campaigns against the Mamluks; perhaps he was preoccupied with other problems, or was hoping for cooperation from the West.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '9' }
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
