import { definePolity } from '../../schema'

export default definePolity({
  id: 'kievan-rus',
  names: [
    { text: 'Kievan Rus\'', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'confederation',
  start: {
    alts: [
      {
        value: { d: '0880', approx: true },
        cites: [
          { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '7' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1240' },
        cites: [
          { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '21' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'europe'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:kyiv',
      cites: [
        { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '7' } }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 1108445 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Kievan Rus\', the first East Slavic state, emerged in the ninth century A.D. and developed a complex and frequently unstable political system that flourished until the thirteenth century, when it declined abruptly.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q2',
          text: 'According to the Primary Chronicle , the earliest chronicle of Kievan Rus\', a Varangian named Rurik first established himself in Novgorod, just south of modern-day St. Petersburg, in about 860 before moving south and extending his authority to Kiev.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '7' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'Another Varangian, Oleg, moved south from Novgorod to expel the Khazars from Kiev and founded Kievan Rus\' about A.D. 880.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '7' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The zenith of the state\'s power came during the reigns of Prince Vladimir (r. 978-1015) and Prince Yaroslav (the Wise; r. 1019-54).',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '9' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q5',
          text: 'Vladimir\'s greatest achievement was the Christianization of Kievan Rus\', a process that began in 988.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '9' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q6',
          text: 'In 1169 Prince Andrey Bogolyubskiy of Vladimir-Suzdal\' dealt a severe blow to the waning power of Kievan Rus\' when his armies sacked the city of Kiev.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '17' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q7',
          text: 'In the early thirteenth century, Prince Roman Mstislavich united the two previously separate principalities, conquered Kiev, and assumed the title of grand duke of Kievan Rus\'.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '18' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q8',
          text: 'In 1204 the forces of the Fourth Crusade sacked Constantinople, making the Dnepr trade route marginal.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '14' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    },
    {
      kind: 'aftermath',
      quotes: [
        {
          id: 'q9',
          text: 'In 1299, in the wake of the Mongol invasion, the metropolitan of the Orthodox Church moved to the city of Vladimir, and Vladimir-Suzdal\' replaced Kievan Rus\' as the religious center.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '17' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q10',
          text: 'Kievan Rus\' also left a powerful legacy. The leader of the Rurik Dynasty united a large territory inhabited by East Slavs into an important, albeit unstable, state.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '24' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q11',
          text: 'After Vladimir accepted Eastern Orthodoxy, Kievan Rus\' came together under a church structure and developed a Byzantine-Slavic synthesis in culture, statecraft, and the arts.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '24' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Kievan-rus-1015-1113-%28en%29.png/1280px-Kievan-rus-1015-1113-%28en%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Kievan-rus-1015-1113-(en).png',
    credit: { creator: 'Yuri Koryakov' },
    license: { id: 'cc-by-sa', version: '2.5', url: 'https://creativecommons.org/licenses/by-sa/2.5' }
  }
})
