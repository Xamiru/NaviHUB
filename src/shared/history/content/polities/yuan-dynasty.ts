import { definePolity } from '../../schema'

export default definePolity({
  id: 'yuan-dynasty',
  names: [
    { text: 'Yuan dynasty', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '1279' },
        cites: [
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '1' }
          },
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
        value: { d: '1368' },
        cites: [
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '1' }
          },
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '6' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 1,
  capitals: [
    {
      ref: 'place:beijing',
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
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
        }
      ]
    }
  ],
  predecessors: [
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
  cshapes: [
    { set: 'early', code: 7313 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Even before the extinction of the Song dynasty, Kublai Khan had established the first alien dynasty to rule all China--the Yuan (1279-1368).',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Mongolian Interlude', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/china/10.htm' }
        },
        {
          id: 'q2',
          text: 'Khubilai, who took the Chinese-style reign title Zhiyuan ("the greatest of the Yuan"), proved himself to be one of the most able rulers of imperial China.',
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
          text: 'Mengke prosecuted the war in China with intensity and skill. His principal assistant was Khubilai, who was appointed viceroy in China.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Mengke and the War in China', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/17.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'A major development was Khubilai\'s establishment in 1260 of a winter capital at what is now Beijing but was then called Dadu ("great capital," also called Khanbalik--Marco Polo\'s Cambaluc) which shifted the political center of the Mongol empire south into China and increased Chinese influence.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        },
        {
          id: 'q5',
          text: 'The Mongols sought, but failed, to govern China through its traditional institutions.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        },
        {
          id: 'q6',
          text: 'A rich cultural diversity evolved in China during the Yuan Dynasty, as it had in other periods of foreign dynastic rule.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        },
        {
          id: 'q7',
          text: 'The Mongols undertook extensive public works.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/19.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q8',
          text: 'In time, Khubilai\'s successors became sinicized, and they then lost all influence on other Mongol lands across Asia.',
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
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Yuan_dynasty_under_Kublai_Khan.png/1280px-Yuan_dynasty_under_Kublai_Khan.png',
    page: 'https://commons.wikimedia.org/wiki/File:Yuan_dynasty_under_Kublai_Khan.png',
    credit: { creator: 'Fazoffic' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
