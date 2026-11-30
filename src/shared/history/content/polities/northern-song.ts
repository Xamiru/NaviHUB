import { definePolity } from '../../schema'

export default definePolity({
  id: 'northern-song',
  names: [
    { text: 'Northern Song', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '0960' },
        cites: [
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '3' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1127' },
        cites: [
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 3,
  cshapes: [
    { set: 'early', code: 7462, from: 960, to: 1127 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The founders of the Song dynasty built an effective centralized bureaucracy staffed with civilian scholar-officials.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/china/9.htm' }
        },
        {
          id: 'q2',
          text: 'The Song dynasty is notable for the development of cities not only for administrative purposes but also as centers of trade, industry, and maritime commerce.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/china/9.htm' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q3',
          text: 'Culturally, the Song refined many of the developments of the previous centuries.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/china/9.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Alongtheriver_QingMing.jpg/1280px-Alongtheriver_QingMing.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Alongtheriver_QingMing.jpg',
    credit: { creator: 'Zhang Zeduan' },
    license: { id: 'public-domain' }
  }
})
