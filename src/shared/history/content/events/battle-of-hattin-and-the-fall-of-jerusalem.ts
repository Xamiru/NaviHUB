import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-hattin-and-the-fall-of-jerusalem',
  names: [
    { text: 'Battle of Hattin and the Fall of Jerusalem', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1187-07' },
        cites: [
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1187-10-02' },
        cites: [
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
        ],
        heldBy: [
          { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 1,
  places: [
    {
      ref: 'place:hattin',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
      ]
    },
    {
      ref: 'place:jerusalem',
      cites: [
        {
          source: 'loc-syria-country-study-1987',
          loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-jerusalem',
      cites: [
        { source: 'loc-israel-country-study-1988', loc: { section: 'PALESTINE', para: '4' } }
      ]
    },
    {
      ref: 'polity:ayyubid-sultanate',
      cites: [
        {
          source: 'loc-syria-country-study-1987',
          loc: { section: 'Succeeding Caliphates and Kingdoms', para: '6' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'saladin',
      name: 'Saladin’s army',
      polity: 'polity:ayyubid-sultanate',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
      ]
    },
    {
      key: 'crusaders',
      name: 'The Latin kingdom’s levy',
      polity: 'polity:kingdom-of-jerusalem',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:saladin',
      role: 'commander',
      side: 'saladin',
      cites: [
        {
          source: 'loc-syria-country-study-1987',
          loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
        }
      ]
    },
    {
      name: 'Guy de Lusignan',
      role: 'head-of-state',
      side: 'crusaders',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
      ]
    },
    {
      name: 'Raynald of Chatillon',
      role: 'commander',
      side: 'crusaders',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
      ]
    },
    {
      name: 'Raymund of Tripoli',
      role: 'commander',
      side: 'crusaders',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:third-crusade',
      rel: 'led-to',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '37' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Saladin besieged Jerusalem on September 20, 1187, and 9 days later Jerusalem surrendered.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        },
        {
          id: 'q2',
          text: 'The jihad was to liberate Jerusalem, the third holiest city to Muslims, who call it Bayt Quds (the house of holiness) in memory of Muhammad\'s stopping there on his night journey to heaven.',
          lang: 'en',
          cite: {
            source: 'loc-syria-country-study-1987',
            loc: { section: 'Succeeding Caliphates and Kingdoms', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/syria/6.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'The fingers of the clock had been pushed back; once more things were as they had been at the time of the First Crusade; once more the West must arm itself for the holy war and the recovery of Jerusalem—but now it must face a united Mahommedan world, where in 1096 it had found political and religious dissension, and it must attempt its vastly heavier task without the morning freshness of a new religious impulse, and with something of the weariness of a hundred years of struggle upon its shoulders.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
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
            value: { d: '1186' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q4',
        text: 'Raynald of Chatillon, the second husband of Constance of Antioch, after languishing in captivity from 1159 to 1176, had been granted the seignory of Krak, to the east and south of the Dead Sea. From this point of vantage he began depredations on the Red Sea (1182), building a fleet, and seeking to attack Medina and Mecca—a policy which may be interpreted either as mere buccaneering, or as a calculated attempt to deal a blow at Mahommedanism in its very centre. Driven from the Red Sea by Saladin, he turned from buccaneering to brigandage, and infested the great trade-route from Damascus to Egypt, which passed close by his seignory. In 1186 he attacked a caravan in which the sister of Saladin was travelling, thus violating a four years’ truce, which, after some two years’ skirmishing, Saladin and Raymund of Tripoli had made in the previous year owing to the general prevalence of famine.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1187-10-02' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'At Tiberias a little squadron of the brethren of the two Orders went down before Saladin’s cavalry in May; at Hattin the levy en masse of the kingdom, some 20,000 strong, foolishly marching over a sandy plain under the heat of a July sun, was utterly defeated; and after a fortnight’s siege Jerusalem capitulated (October 2nd, 1187).',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '35' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Saladin_the_Victorious.jpg/1280px-Saladin_the_Victorious.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Saladin_the_Victorious.jpg',
    credit: { creator: 'Gustave Doré' },
    license: { id: 'public-domain' }
  }
})
