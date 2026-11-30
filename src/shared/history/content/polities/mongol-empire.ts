import { definePolity } from '../../schema'

export default definePolity({
  id: 'mongol-empire',
  names: [
    { text: 'Mongol Empire', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'empire',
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
  end: {
    alts: [
      {
        value: { d: '1261', notAfter: '1262', approx: true },
        cites: [
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '9' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'east-asia', 'iran'],
  prominence: 1,
  capitals: [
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
  cshapes: [
    { set: 'early', code: 12557 }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Mongol_Empire_%28populated_areas%29.svg/1280px-Mongol_Empire_%28populated_areas%29.svg.png',
    page: 'https://commons.wikimedia.org/wiki/File:Mongol_Empire_(populated_areas).svg',
    credit: { creator: 'Nagihuin' },
    license: { id: 'cc0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'MONGOLS, an Altaic people whose home lay in the east of the modern republic of Mongolia, and who, under the leadership of Temüjin (d. 624/1227; better known as Čengiz Khan), conquered an empire that embraced China, Central Asia, the south Russian steppe, Iran, Afghanistan and Iraq.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '2' }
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
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Possibly first mentioned in texts of the Chinese Tang dynasty (618-907), the Mongols, like their nomadic and forest-dwelling neighbors, were subject during the eleventh and early twelfth centuries to the Khitan (Ḵetā; Ḵeṭā), a people of probably Mongolian stock who forged an extensive empire in eastern Asia and ruled over part of northern China as the Liao dynasty (1004-1125).',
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
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'In compliance with the will of the dead khan, a kuriltai at Karakorum in 1228 selected Ogedei as khan.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
        },
        {
          id: 'q4',
          text: 'During his lifetime Čengiz Khan had allotted to his kinsfolk specific grazing-grounds, together with the nomadic troops and bodies of the subject people—the units called ulus (olus) in the sources.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q5',
          text: 'In compliance with the wishes of Chinggis, as expressed presumably in his legal code, the yasaq, his vast empire had been apportioned among his sons (only three survived; the eldest, Jochi, had died in 1227), and his sons\' descendants, subject to the overall authority of the khan at Karakorum, which was rebuilt in 1235 by Ogedi.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/14.htm' }
        },
        {
          id: 'q6',
          text: 'Mungkā’s death in 657/1259 was followed by a full-blown civil war between his brothers Qubilai (Qubelāy) and Ariḡ Böke (Ariḡ Bukā) and their respective supporters among the princes, which ended only with the defeat and surrender of Ariḡ Bukā in 662/1264.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '8' }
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
          id: 'q7',
          text: 'The empire thus splintered in about 1261-2 into four discrete and independent khanates, each still a formidable power in its own right: the dominions of the qaghan in China and Mongolia; the Chaghatayid khanate in Central Asia; the Golden Horde; and the Ilkhanate in Iran and Iraq.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q8',
          text: 'The effect of the empire’s disintegration was to halt Mongol expansion, except on the Chinese frontier.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q9',
          text: 'The last Mongol emperor of China was expelled by the native Ming dynasty in 1368.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '2' }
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
      kind: 'legacy',
      quotes: [
        {
          id: 'q10',
          text: 'The Mongols had such a lasting impact because they established the tradition that the legitimate ruler of any Central Asian state could only be a blood descendant of Chinggis Khan.',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'The Mongol Period', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/uzbekistan/4.htm' }
        }
      ]
    }
  ]
})
