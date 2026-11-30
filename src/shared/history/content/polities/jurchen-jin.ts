import { definePolity } from '../../schema'

export default definePolity({
  id: 'jurchen-jin',
  names: [
    { text: 'Jin dynasty', lang: 'en', role: 'primary' },
    {
      text: 'Great Jin',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Kitan and Jurchen', para: '5' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '1115' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Kitan and Jurchen', para: '5' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1234' },
        cites: [
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Kitan and Jurchen', para: '5' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:kaifeng',
      cites: [
        {
          source: 'loc-mongolia-country-study-1989',
          loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 5066 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The Jurchen leader proclaimed himself the founder of a new era, the Jin Dynasty (1115-1234).',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Kitan and Jurchen', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mongolia/9.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'A major goal of Chinggis was the conquest of Jin, both to avenge earlier defeats and to gain the riches of northern China.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Early Wars in China', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mongolia/11.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'Subetei then completed the conquest of the Jin empire, driving many of the Jurchen back into their original homeland, but absorbing others into the Mongol army for the further conquest of China.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Successors of Chinggis, 1228-59', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/mongolia/14.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Jurchen_Jin_Circuits.png',
    page: 'https://commons.wikimedia.org/wiki/File:Jurchen_Jin_Circuits.png',
    credit: { creator: 'SY' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
