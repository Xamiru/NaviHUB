import { definePerson } from '../../schema'

export default definePerson({
  id: 'oljeitu',
  names: [
    { text: 'Öljeitü', lang: 'en', role: 'primary' },
    {
      text: 'Öljeytü',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '15' }
        }
      ]
    },
    {
      text: 'Uljāytu',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-jame-al-tawarik',
          loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '1' }
        }
      ]
    },
    { text: 'اولجایتو', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1280', approx: true },
        cites: [
          {
            source: 'loc-name-authority-oljeitu',
            loc: {
              section: 'Uljāytū Khudābandah, Ilkhan of Iran, approximately 1280-1316',
              para: '0'
            }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1316-12' },
        cites: [
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
          },
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '3' }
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
            value: { d: '1304' },
            cites: [
              { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '3' } },
              {
                source: 'iranica-amitai-il-khanids-i-dynastic-history',
                loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1316-12' },
            cites: [
              {
                source: 'iranica-jackson-abu-said-bahador-khan',
                loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
        },
        { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '3' } }
      ]
    }
  ],
  family: [
    {
      person: 'person:ghazan',
      rel: 'sibling',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '15' }
        },
        { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '3' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Khan_Oljaitu_accepts_Yuan_ambassadors%2C_as_featured_in_Majma%27_al-Tavarikh.jpg/1280px-Khan_Oljaitu_accepts_Yuan_ambassadors%2C_as_featured_in_Majma%27_al-Tavarikh.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Khan_Oljaitu_accepts_Yuan_ambassadors,_as_featured_in_Majma%27_al-Tavarikh.jpg',
    credit: { institution: 'British Museum' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Ḡāzān died in 1304 at the age of 33. Possessing wide intellectual horizons, he was in many respects the greatest of the Il-khans. He was succeeded by his brother Öljeytü, whose early reign was marked by an attempt at unity and an end to conflict among the various Mongols rulers.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '15' }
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
          text: 'Öljeytü also had little success in 1307 in bringing the troublesome Gilān region under firmer control.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'After several years of waiting for a Frankish response to his call for joint action, Öljeytü decided to launch the offensive with only his own forces.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '15' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q4',
          text: 'More success was achieved in the East, when in 1314 interference from both the Chaghatayids in Transoxiana and the Negüderis (Qauranas) in Afghanistan was brought to an end.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '16' }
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
          text: 'On his deathbed in 716/1316 Öljeitü commended Čobān to his twelve-year old son and successor, Sultan Abū Saʿīd, who duly confirmed Čobān’s position as chief amir',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    }
  ]
})
