import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'founding-of-the-mongol-empire',
  names: [
    { text: 'Founding of the Mongol Empire', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'founding',
  start: {
    alts: [
      {
        value: { d: '1206' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
          },
          {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '3' }
          },
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'east-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:karakorum',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '3' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:mongol-empire',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:genghis-khan',
      role: 'leader',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:otrar-incident', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In 1206 Temujin\'s leadership of all Mongols and other peoples they had conquered between the Altai Mountains and the Da Hinggan (Greater Khingan) Range was acknowledged formally by a kuriltai (council) of chieftains as their khan.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'In time Temujin emerged as the strongest chieftain among a number of contending leaders in a confederation of clan lineages.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        },
        {
          id: 'q3',
          text: 'Temüjin’s early career was spent regrouping the scattered followers of his clan, the Borjigid, and then asserting his authority over neighboring Turco-Mongolian tribes such as the Tatars (Tatār), the Kereyid (Karāit), the Naiman (Nāimān), the Merkid (Markit) and the Önggüd (Ungkut).',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The contributions of Chinggis to Mongol organizational development had lasting impact.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        },
        {
          id: 'q7',
          text: 'A census system was developed to organize the decimal-based political jurisdictions and to recruit soldiers more easily.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Era of Chinggis Khan, 1206-27', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/10.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1206', approx: true },
            cites: [
              {
                source: 'iranica-jackson-mongols-i-the-people',
                loc: { section: 'MONGOLS i. The people', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'In about 1206 a tribal assembly proclaimed him ruler of “all those who dwell in felt tents,” with the title Činggis (Čengiz) Khan.',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '3' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/mongols' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1209' },
            cites: [
              {
                source: 'iranica-jackson-mongols-i-the-people',
                loc: { section: 'MONGOLS i. The people', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'The Tangud (Xi-Xia; Hsi-Hsia) state in Gan-su (Kan-su) was reduced to tributary status in 1209, and from 1211 Mongol forces were engaged in almost continual warfare with the Chin dynasty in northern China.',
        lang: 'en',
        cite: {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '3' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/mongols' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/YuanEmperorAlbumGenghis_%28only_the_album%29.jpg/1280px-YuanEmperorAlbumGenghis_%28only_the_album%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumGenghis_(only_the_album).jpg',
    credit: { institution: 'National Palace Museum, Taipei' },
    license: { id: 'public-domain' }
  }
})
