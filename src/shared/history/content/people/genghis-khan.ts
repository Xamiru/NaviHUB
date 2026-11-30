import { definePerson } from '../../schema'

export default definePerson({
  id: 'genghis-khan',
  names: [
    { text: 'Genghis Khan', lang: 'en', role: 'primary' },
    {
      text: 'Chinggis Khan',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
        }
      ]
    },
    {
      text: 'Temüjin',
      lang: 'en',
      role: 'former',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '2' }
        }
      ]
    },
    { text: 'چنگیز خان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1167', approx: true },
        cites: [
          {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '1' }
          }
        ]
      },
      {
        value: { d: '1162' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '2' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress (Mongolia: A Country Study)' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1227' },
        cites: [
          {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '6' }
          },
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Last Campaign of Chinggis Khan', para: '5' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'east-asia'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Great Khan',
      polity: 'polity:mongol-empire',
      start: {
        alts: [
          {
            value: { d: '1206' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1227' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'The Last Campaign of Chinggis Khan', para: '5' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
        },
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Last Campaign of Chinggis Khan', para: '5' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/YuanEmperorAlbumGenghisPortrait.jpg/1280px-YuanEmperorAlbumGenghisPortrait.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumGenghisPortrait.jpg',
    credit: { institution: 'National Palace Museum, Taipei' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ČENGĪZ (Mong. Chinggis) KHAN, probably born in 562-63/1167 in northeastern Mongolia, the founder of the Mongol empire, the most extensive land empire known to history.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Čengīz’s father, Yesügei (Yesūkāy), was a minor Mongol chieftain murdered by the enemy tribe of the Tatars when his son, then known as Temuchin (Temūčīn/Temūjīn), was nine years old.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q3',
          text: 'In 1162 (some historians say 1167), Temujin, the first son of Mongol chieftain Yesugei, and grandson of Kabul, was born.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q4',
          text: 'Čengīz’s principal target was China, which at that time was divided into three realms, Hsi Hsia (Pinyin: Xixia) in the north-west, the Chin (Jin) dynasty (1115-1234; ruled by the Jürchen [Nü-chen/Pinyin: Nü-zhen] of Manchuria) in the north, and the native Chinese Southern Sung dynasty (1127-1279) in the south.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q5',
          text: 'Sixteen years of nearly constant warfare followed as Temujin consolidated his power north of the Gobi.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q6',
          text: 'A premonition of death caused Chinggis to head back to Mongolia, but he died en route.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Last Campaign of Chinggis Khan', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/13.htm' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q7',
          text: 'Čengīz Khan had laid the military foundation of an empire which was to continue expanding for a further half century.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q8',
          text: 'Čengīz’s achievement, though hardly positive from the point of view of Persia, was by no means wholly a military and a destructive one.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        }
      ]
    }
  ]
})
