import { definePerson } from '../../schema'

export default definePerson({
  id: 'kublai-khan',
  names: [
    { text: 'Kublai Khan', lang: 'en', role: 'primary' },
    {
      text: 'Khubilai Khan',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
        }
      ]
    },
    {
      text: 'Qubilai',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '7' }
        }
      ]
    },
    { text: '忽必烈', lang: 'zh', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1215' },
        cites: [
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '1' }
          }
        ],
        heldBy: [
          {
            kind: 'organization',
            name: 'Library of Congress, Federal Research Division (China: A Country Study)'
          }
        ]
      },
      {
        value: { d: '1216' },
        cites: [
          {
            source: 'loc-name-authority-kublai-khan',
            loc: { section: 'MARC fields 046 and 100' }
          },
          { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '1' } }
        ],
        heldBy: [
          { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' },
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1294' },
        cites: [
          { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '5' } },
          {
            source: 'loc-name-authority-kublai-khan',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Great Khan of the Mongol Empire',
      polity: 'polity:mongol-empire',
      end: {
        alts: [
          {
            value: { d: '1294' },
            cites: [
              {
                source: 'britannica-1911-kublai-khan',
                loc: { section: 'Kublai Khan', para: '5' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
        },
        { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '5' } }
      ]
    },
    {
      title: 'Emperor of the Yuan dynasty',
      polity: 'polity:yuan-dynasty',
      start: {
        alts: [
          {
            value: { d: '1279' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '7' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1294' },
            cites: [
              {
                source: 'britannica-1911-kublai-khan',
                loc: { section: 'Kublai Khan', para: '5' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '7' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/YuanEmperorAlbumKhubilaiPortrait.jpg/1280px-YuanEmperorAlbumKhubilaiPortrait.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumKhubilaiPortrait.jpg',
    credit: { institution: 'National Palace Museum, Taipei', creator: 'Araniko' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'With the resources of his vast empire, Kublai Khan (1215-94), a grandson of Genghis Khan (1167?-1227) and the supreme leader of all Mongol tribes, began his drive against the Southern Song.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/china/10.htm' }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Kublai was born in 1216, and, young as he was, took part with his younger brother Hulagu (afterwards conqueror of the caliph and founder of the Mongol dynasty in Persia) in the last campaign of Jenghiz (1226–27).',
          lang: 'en',
          cite: { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kublai_Khan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'In 1252 and 1253, Khubilai conquered Nanchao (modern Yunnan).',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Mengke and the War in China', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/17.htm' }
        },
        {
          id: 'q4',
          text: 'Kublai was then named his brother’s lieutenant in Cathay, and operations were resumed.',
          lang: 'en',
          cite: { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kublai_Khan'
          }
        },
        {
          id: 'q5',
          text: 'Khubilai did not share Mengke\'s fierce desire to conquer the world.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        }
      ]
    },
    {
      kind: 'later-life',
      quotes: [
        {
          id: 'q6',
          text: 'In January 1293, Khubilai invaded Java and defeated the local ruler, only to be driven off the island by a Javanese ally who turned against him.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        }
      ]
    }
  ]
})
