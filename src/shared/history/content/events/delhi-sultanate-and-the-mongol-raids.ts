import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'delhi-sultanate-and-the-mongol-raids',
  names: [
    { text: 'Delhi Sultanate and the Mongol Raids', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'other',
  start: {
    alts: [
      {
        value: { d: '1296' },
        cites: [
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1315' },
        cites: [
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia'],
  prominence: 3,
  places: [
    {
      ref: 'place:delhi',
      cites: [
        { source: 'britannica-1911-delhi', loc: { section: 'DELHI', para: '12' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:delhi-sultanate',
      cites: [
        {
          source: 'loc-india-country-study-1995',
          loc: { section: 'The Coming of Islam', para: '2' }
        }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '9' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:alauddin-khalji',
      role: 'head-of-state',
      cites: [
        {
          source: 'loc-india-country-study-1995',
          loc: { section: 'The Coming of Islam', para: '2' }
        }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Sultan Ala-ud-Din made an attempt to reassess, systematize, and unify land revenues and urban taxes and to institute a highly centralized system of administration over his realm, but his efforts were abortive.',
          lang: 'en',
          cite: {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/india/10.htm' }
        },
        {
          id: 'q2',
          text: 'Perhaps the greatest contribution of the sultanate was its temporary success in insulating the subcontinent from the potential devastation of the Mongol invasion from Central Asia in the thirteenth century.',
          lang: 'en',
          cite: {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/pakistan/5.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'The most remarkable monarch of this dynasty was Ala-ud-din, during whose reign Delhi was twice exposed to attack from invading hordes of Moguls.',
          lang: 'en',
          cite: { source: 'britannica-1911-delhi', loc: { section: 'DELHI', para: '12' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Delhi'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Alai_Darwaza%2C_Qutb_Complex%2C_Delhi.jpg/1280px-Alai_Darwaza%2C_Qutb_Complex%2C_Delhi.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Alai_Darwaza,_Qutb_Complex,_Delhi.jpg',
    credit: { creator: 'Shadabgdg' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  related: [
    { ref: 'event:ghurid-conquest-of-northern-india', rel: 'preceded-by' }
  ]
})
