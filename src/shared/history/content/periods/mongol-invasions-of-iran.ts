import { definePeriod } from '../../schema'

export default definePeriod({
  id: 'mongol-invasions-of-iran',
  names: [
    { text: 'Mongol invasions of Iran', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  periodType: 'war-period',
  start: {
    alts: [
      {
        value: { d: '1219' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '3' }
          },
          {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1258' },
        cites: [
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          },
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 2,
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Prise_d%27Alam%C3%BBt_%281256%29.jpeg/1280px-Prise_d%27Alam%C3%BBt_%281256%29.jpeg',
    page: 'https://commons.wikimedia.org/wiki/File:Prise_d%27Alam%C3%BBt_(1256).jpeg',
    credit: { institution: 'Bibliothèque nationale de France', creator: 'Sayf al-Vâhidî' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Iran was subjugated in three stages.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '6' }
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
          id: 'q2',
          text: 'The dispatch of Čengiz Khan’s grandson Hülegü (Hulāgu) to Iran by his brother, the qaghan Möngke (Mungkā), in 653/1255 inaugurated the third and final phase in the conquest.',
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
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'Mongol rulers who followed Genghis Khan did little to improve Iran\'s situation.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Invasions of the Mongols and Tamerlane', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/10.htm' }
        }
      ]
    }
  ]
})
