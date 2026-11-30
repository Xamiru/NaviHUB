import { definePolity } from '../../schema'

export default definePolity({
  id: 'sultanate-of-rum',
  names: [
    {
      text: 'Sultanate of Rum',
      lang: 'en',
      role: 'primary',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '7' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  polityType: 'sultanate',
  start: {
    alts: [
      {
        value: { d: '1084', approx: true },
        cites: [
          { source: 'britannica-1911-seljuks', loc: { section: 'Seljūks', para: '10' } }
        ],
        heldBy: [
          { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 3,
  capitals: [
    {
      ref: 'place:konya',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '8' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 975405 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The gazis carved out a number of states there, under the nominal suzerainty of Baghdad, states that were continually reinforced by further Turkish immigration. The strongest of these states to emerge was the Seljuk sultanate of Rum ("Rome," i.e., Byzantine Empire), which had its capital at Konya (Iconium).',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q2',
          text: 'During the twelfth and thirteenth centuries, Rum became dominant over the other Turkish states',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'In 1071 Alp Arslan routed the Byzantine army at Manzikert near Lake Van, opening all of Anatolia to conquest by the Turks.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The society and economy of the Anatolian countryside were unchanged by the Seljuks, who had simply replaced Byzantine officials with a new elite that was Turkish and Muslim.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '9' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q5',
          text: 'Turks allied with Greeks in Anatolia against the Latins, and Greeks with Turks against the Mongols.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '12' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Seljuk_Sultanate_of_Rum_1190_Locator_Map.svg/1280px-Seljuk_Sultanate_of_Rum_1190_Locator_Map.svg.png',
    page: 'https://commons.wikimedia.org/wiki/File:Seljuk_Sultanate_of_Rum_1190_Locator_Map.svg',
    credit: { creator: 'MapMaster' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
