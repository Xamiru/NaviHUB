import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'kublai-khan-and-the-yuan-dynasty',
  names: [
    { text: 'Kublai Khan and the Yuan Dynasty', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'founding',
  start: {
    alts: [
      {
        value: { d: '1260' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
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
          { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '5' } }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:beijing',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:yuan-dynasty',
      cites: [
        {
          source: 'loc-china-country-study-1987',
          loc: { section: 'Mongolian Interlude', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '8' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:kublai-khan',
      role: 'leader',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
        }
      ]
    },
    {
      name: 'Bayan',
      role: 'commander',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    },
    {
      name: 'Arik-Buka',
      role: 'combatant',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:fall-of-the-southern-song',
      rel: 'led-to',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '7' }
        }
      ]
    },
    {
      ref: 'event:mongol-invasions-of-japan',
      rel: 'led-to',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '6' }
        }
      ]
    },
    {
      ref: 'event:fall-of-the-yuan-dynasty',
      rel: 'followed-by',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Yuan Dynasty', para: '6' }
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
          text: 'The overwhelming choice of the kuriltai as Mengke\'s successor was his equally brilliant brother, Khubilai. Khubilai\'s selection was opposed violently, however, by his younger brother, Arik-Buka. This opposition precipitated a civil war won by Khubilai in 1261.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        },
        {
          id: 'q2',
          text: 'After the Song Dynasty had been destroyed, in 1279 Khubilai declared himself emperor of a united China with its capital at Dadu, and he established the Yuan ("first," "beginning") Dynasty (1279-1368).',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '7' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'By the mid-thirteenth century, the Mongols had subjugated north China, Korea, and the Muslim kingdoms of Central Asia and had twice penetrated Europe. With the resources of his vast empire, Kublai Khan (1215-94), a grandson of Genghis Khan (1167?-1227) and the supreme leader of all Mongol tribes, began his drive against the Southern Song.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/china/10.htm' }
        },
        {
          id: 'q4',
          text: 'Taking seriously the legacy of world conquest, Mengke decided to place primary emphasis on completing the conquest of Asia, particularly China; Europe was to be dealt with later. Because the Song had had the benefit of a lull of nearly ten years in which to recover and to reorganize, conquering Asia had become more difficult than it would have been earlier. Mengke himself took command, but he also placed great responsibility on his younger brother, Khubilai.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Mengke and the War in China', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/17.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q5',
          text: 'Khubilai maintained a summer residence north of the Great Wall at Shangdu (the Xanadu of Coleridge).',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        },
        {
          id: 'q6',
          text: 'Neither Khubilai nor Hulegu made a serious effort to avenge the defeat of Ain Jalut. Both devoted their attention primarily to consolidating their conquests, to suppressing dissidence, and to reestablishing law and order.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'Qubelāy and his successors recognized the new status of Hulāgu and his line, the Il-khans, and the alliance between these two Toluid branches of the dynasty persisted well into the 14th century.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q8',
          text: 'The reigns of the later Yuan emperors were short and were marked by intrigues and rivalries.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1261' },
            cites: [
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
              }
            ],
            heldBy: [
              {
                kind: 'organization',
                name: 'Library of Congress, Federal Research Division (Mongolia: A Country Study)'
              }
            ]
          },
          {
            value: { d: '1264' },
            cites: [
              {
                source: 'iranica-jackson-mongols-i-the-people',
                loc: { section: 'MONGOLS i. The people', para: '7' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'Peter Jackson' }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Mungkā’s death in 657/1259 was followed by a full-blown civil war between his brothers Qubilai (Qubelāy) and Ariḡ Böke (Ariḡ Bukā) and their respective supporters among the princes, which ended only with the defeat and surrender of Ariḡ Bukā in 662/1264.',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '7' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/mongols' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1264' },
            cites: [
              {
                source: 'britannica-1911-kublai-khan',
                loc: { section: 'Kublai Khan', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Kublai assumed the succession, but it was disputed by his brother Arikbugha and by his cousin Kaidu, and wars with these retarded the prosecution of the southern conquest. Doubtless, however, this was constantly before Kublai as a great task to be accomplished, and its fulfilment was in his mind when he selected as the future capital of his empire the Chinese city that we now know as Peking. Here, in 1264, to the north-east of the old city, which under the name of Yenking had been an occasional residence of the Kin sovereigns, he founded his new capital, a great rectangular plot of 18 m. in circuit.',
        lang: 'en',
        cite: { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '3' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kublai_Khan'
        }
      }
    },
    {
      date: {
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
      quote: {
        id: 'q11',
        text: 'Kublai himself died in 1294, at the age of seventy-eight.',
        lang: 'en',
        cite: { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '5' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kublai_Khan'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/YuanEmperorAlbumKhubilaiFull.jpg/1280px-YuanEmperorAlbumKhubilaiFull.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumKhubilaiFull.jpg',
    credit: { institution: 'National Palace Museum, Taipei', creator: 'Araniko' },
    license: { id: 'public-domain' }
  }
})
