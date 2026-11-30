import { definePolity } from '../../schema'

export default definePolity({
  id: 'southern-song',
  names: [
    { text: 'Southern Song', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'empire',
  start: {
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
  end: {
    alts: [
      {
        value: { d: '1279' },
        cites: [
          {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '3' }
          },
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 3,
  capitals: [
    {
      ref: 'place:hangzhou',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Khubilai Khan and the Yuan Dynasty, 1261-1368', para: '3' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 7462, from: 1127, to: 1279 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Song period divides into two phases: Northern Song (960-1127) and Southern Song (1127-1279).',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/china/9.htm' }
        },
        {
          id: 'q2',
          text: 'The division was caused by the forced abandonment of north China in 1127 by the Song court, which could not push back the nomadic invaders.',
          lang: 'en',
          cite: {
            source: 'loc-china-country-study-1987',
            loc: { section: 'Restoration of Empire', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/china/9.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'The Chinese empire began to crumble, however, under the impact of a series of brilliant campaigns, personally directed by Mengke between 1257 and 1259.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Mengke and the War in China', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/17.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/SongEmperorAlbumGaozongPortrait.jpg/1280px-SongEmperorAlbumGaozongPortrait.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:SongEmperorAlbumGaozongPortrait.jpg',
    credit: { institution: 'National Palace Museum, Taipei' },
    license: { id: 'public-domain' }
  }
})
