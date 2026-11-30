import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'fall-of-the-southern-song',
  names: [
    { text: 'Fall of the Southern Song', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'dissolution',
  start: {
    alts: [
      {
        value: { d: '1276' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
          },
          { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '4' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1279' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
          },
          { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '4' } }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 3,
  places: [
    {
      ref: 'place:hangzhou',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    },
    {
      ref: 'place:guangzhou',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:southern-song',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    },
    {
      ref: 'polity:yuan-dynasty',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '7' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'mongols',
      name: 'Mongols',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    },
    {
      key: 'song',
      name: 'Song',
      polity: 'polity:southern-song',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:kublai-khan',
      role: 'leader',
      side: 'mongols',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    },
    {
      name: 'Bayan',
      role: 'commander',
      side: 'mongols',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:kublai-khan-and-the-yuan-dynasty',
      rel: 'followed-by',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '7' }
        }
      ]
    },
    {
      ref: 'event:mongol-conquest-of-the-jin',
      rel: 'preceded-by',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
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
          text: 'In 1268 Khubilai was able to turn his full attention to the war in China. A series of campaigns, distinguished by the skill of Bayan (grandson of Subetei), culminated in 1276 in the capture of Hangzhou, the Song capital. It took three more years to subdue the outlying provinces. The last action of the war--a naval battle in Guangzhou Bay, in which the remnants of the Song fleet were destroyed by a Mongol fleet made up of defectors from the Song navy--took place in 1279.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/18.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Song resistance in southern China was based upon determined defense of its well-fortified, well-provisioned cities.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Mengke and the War in China', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/17.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'The siege occupied nearly five years.',
          lang: 'en',
          cite: { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kublai_Khan'
          }
        },
        {
          id: 'q4',
          text: 'It was not, however, till 1276 that the Sung capital surrendered, and Bayan rode into the city (then probably the greatest in the world) as its conqueror.',
          lang: 'en',
          cite: { source: 'britannica-1911-kublai-khan', loc: { section: 'Kublai Khan', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Kublai_Khan'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/China_-_Southern_Song_Dynasty-en.svg/1280px-China_-_Southern_Song_Dynasty-en.svg.png',
    page: 'https://commons.wikimedia.org/wiki/File:China_-_Southern_Song_Dynasty-en.svg',
    credit: { creator: 'Mozzan' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  }
})
