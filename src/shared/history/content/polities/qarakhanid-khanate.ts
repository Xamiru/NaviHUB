import { definePolity } from '../../schema'

export default definePolity({
  id: 'qarakhanid-khanate',
  names: [
    { text: 'Qarakhanid Khanate', lang: 'en', role: 'primary' },
    {
      text: 'Ilak-khanids',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'khanate',
  start: {
    alts: [
      {
        value: { d: '0992' },
        cites: [
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '3' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1212' },
        cites: [
          {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '3' }
          }
        ]
      }
    ]
  },
  regions: ['russia-central-asia'],
  prominence: 3,
  cshapes: [
    { set: 'early', code: 494354 }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Karakhanid_mausoleum_Uzgen.jpg/1280px-Karakhanid_mausoleum_Uzgen.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Karakhanid_mausoleum_Uzgen.jpg',
    credit: { creator: 'Ekrem Canli' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'QARAKHANIDS (Ilak-Khanid or Āl-e Ḵāqān), the first Muslim Turkic dynasty that ruled in Central Asia from the Tarim basin to the Oxus river, from the mid-late 10th century until the beginning of the 13th.',
          lang: 'en',
          cite: { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ilak-khanids'
          }
        },
        {
          id: 'q2',
          text: 'In the east, these Turks were led by the Qarakhanids, who conquered the Samanids.',
          lang: 'en',
          cite: {
            source: 'loc-uzbekistan-country-study-1996',
            loc: { section: 'Mawarannahr', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/uzbekistan/3.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'When the new Qara-khanid ruler, Arslan Ilig Naṣr b. ʿAli, again moved against Bukhara, he cooperated with the Ghaznavids, and in 999 the Ghaznavids and the Qara-khanids divided the Samanid dominions between them, the Ghaznavids getting Khorasan and the Qara-khanids Transoxania',
          lang: 'en',
          cite: { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ilak-khanids'
          }
        },
        {
          id: 'q4',
          text: 'The result of these events was that around 1040 the Qara-khanid state was divided into two independent khanates, the eastern, ruled by the Hasanids, and the western, ruled by the ʿAlids.',
          lang: 'en',
          cite: { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ilak-khanids'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q5',
          text: 'The independent Western Khanate was consolidated under the rule of Ṭamḡāj Khan Ebrāhim b. Naṣr (r. 1040-69), widely considered a just and devout ruler in the Muslim sources',
          lang: 'en',
          cite: { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ilak-khanids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The Qara Khitay won over the Qarluqs and Qangli, but they also took over Balāsāḡun, which became their capital.',
          lang: 'en',
          cite: { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ilak-khanids'
          }
        },
        {
          id: 'q7',
          text: 'In 1137 the Qara Khitay defeated the Western Qara-khanids in Ḵojand, on the banks of the Syr Daryā, but did not pursue them further into Transoxania.',
          lang: 'en',
          cite: { source: 'iranica-biran-qarakhanids', loc: { section: 'QARAKHANID', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ilak-khanids'
          }
        }
      ]
    }
  ]
})
