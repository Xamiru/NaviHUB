import { definePolity } from '../../schema'

export default definePolity({
  id: 'khmer-empire',
  names: [
    { text: 'Khmer Empire', lang: 'en', role: 'primary' },
    {
      text: 'Kambuja',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-cambodia-country-study-1987',
          loc: { section: 'Introduction', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '0801', approx: true, notAfter: '0900' },
        cites: [
          {
            source: 'loc-cambodia-country-study-1987',
            loc: { section: 'Introduction', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1431' },
        cites: [
          {
            source: 'loc-cambodia-country-study-1987',
            loc: { section: 'Introduction', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['southeast-asia'],
  prominence: 3,
  cshapes: [
    { set: 'early', code: 201705 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'THE KHMER PEOPLE were among the first in Southeast Asia to adopt religious ideas and political institutions from India and to establish centralized kingdoms encompassing large territories.',
          lang: 'en',
          cite: {
            source: 'loc-cambodia-country-study-1987',
            loc: { section: 'Introduction', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/cambodia/3.htm' }
        },
        {
          id: 'q2',
          text: 'The golden age of Khmer civilization, however, was the period from the ninth to the thirteenth century, when the kingdom of Kambuja, which gave Kampuchea, or Cambodia, its name, ruled large territories from its capital in the region of Angkor in western Cambodia.',
          lang: 'en',
          cite: {
            source: 'loc-cambodia-country-study-1987',
            loc: { section: 'Introduction', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/cambodia/3.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'Under Jayavarman VII (1181-ca. 1218), Kambuja reached its zenith of political power and cultural creativity.',
          lang: 'en',
          cite: {
            source: 'loc-cambodia-country-study-1987',
            loc: { section: 'Introduction', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/cambodia/3.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'The Angkorian monarchy survived until 1431, when the Thai captured Angkor Thom and the Cambodian king fled to the southern part of his country.',
          lang: 'en',
          cite: {
            source: 'loc-cambodia-country-study-1987',
            loc: { section: 'Introduction', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/cambodia/3.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Khmer_Empire_1203_Map.png/1280px-Khmer_Empire_1203_Map.png',
    page: 'https://commons.wikimedia.org/wiki/File:Khmer_Empire_1203_Map.png',
    credit: { creator: 'Tanakorn Srichaisuphakit' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
