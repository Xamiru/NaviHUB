import { definePolity } from '../../schema'

export default definePolity({
  id: 'delhi-sultanate',
  names: [
    { text: 'Delhi Sultanate', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'sultanate',
  start: {
    alts: [
      {
        value: { d: '1206' },
        cites: [
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          }
        ],
        heldBy: [
          {
            kind: 'organization',
            name: 'Library of Congress, Federal Research Division (India: A Country Study)'
          }
        ]
      },
      {
        value: { d: '1211' },
        cites: [
          {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '3' }
          }
        ],
        heldBy: [
          {
            kind: 'organization',
            name: 'Library of Congress, Federal Research Division (Pakistan: A Country Study)'
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1526' },
        cites: [
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          },
          {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:delhi',
      cites: [
        {
          source: 'loc-india-country-study-1995',
          loc: { section: 'The Coming of Islam', para: '2' }
        },
        { source: 'britannica-1911-delhi', loc: { section: 'DELHI', para: '12' } }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 847420, to: 1290 },
    { set: 'early', code: 919071, from: 1290, to: 1320 },
    { set: 'early', code: 1124402, from: 1320 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In the thirteenth century, Shams-ud-Din Iletmish (or Iltutmish; r. 1211-36), a former slave-warrior, established a Turkic kingdom in Delhi, which enabled future sultans to push in every direction; within the next 100 years, the Delhi Sultanate extended its sway east to Bengal and south to the Deccan, while the sultanate itself experienced repeated threats from the northwest and internal revolts from displeased, independent-minded nobles.',
          lang: 'en',
          cite: {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/india/10.htm' }
        },
        {
          id: 'q2',
          text: 'The territory under control of the Muslim rulers in Delhi expanded rapidly.',
          lang: 'en',
          cite: {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/pakistan/5.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'During the last quarter of the twelfth century, Muhammad of Ghor invaded the Indo-Gangetic Plain, conquering in succession Ghazni, Multan, Sindh, Lahore, and Delhi.',
          lang: 'en',
          cite: {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/pakistan/5.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The sultanate was in constant flux as five dynasties rose and fell: Mamluk or Slave (1206-90), Khalji (1290-1320), Tughluq (1320-1413), Sayyid (1414-51), and Lodi (1451-1526).',
          lang: 'en',
          cite: {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/india/10.htm' }
        },
        {
          id: 'q5',
          text: 'Both the Quran and sharia (Islamic law) provided the basis for enforcing Islamic administration over the independent Hindu rulers, but the sultanate made only fitful progress in the beginning, when many campaigns were undertaken for plunder and temporary reduction of fortresses.',
          lang: 'en',
          cite: {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/india/10.htm' }
        },
        {
          id: 'q6',
          text: 'The sultans of Delhi enjoyed cordial, if superficial, relations with Muslim rulers in the Near East but owed them no allegiance.',
          lang: 'en',
          cite: {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/pakistan/5.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q7',
          text: 'The sultanate suffered from the sacking of Delhi in 1398 by Timur (Tamerlane) but revived briefly under the Lodhis before it was conquered by the Mughals.',
          lang: 'en',
          cite: {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/pakistan/5.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Qutb_complex_3.jpg/1280px-Qutb_complex_3.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Qutb_complex_3.jpg',
    credit: { creator: 'Radhika41' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
