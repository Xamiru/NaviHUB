import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-kose-dag',
  names: [
    { text: 'Battle of Köse Dağ', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1243-06-26' },
        cites: [
          { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } }
        ]
      }
    ]
  },
  regions: ['mena', 'russia-central-asia'],
  prominence: 3,
  places: [
    {
      ref: 'place:kose-dag',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:sultanate-of-rum',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:bayju',
      role: 'commander',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } }
      ]
    },
    {
      name: 'Kayḵosrow II',
      role: 'leader',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } }
      ]
    }
  ],
  related: [
    { ref: 'event:mongol-conquest-of-georgia-and-armenia', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The defeat of the Saljuq sultan Kayḵosrow II at Kösedağ on 6 Moḥarram 641/26 June 1243 was rapidly followed by the reduction of important fortresses such as Sīvās and Caesarea (Kayseri), and the sultan was obliged to acknowledge Mongol overlordship.',
          lang: 'en',
          cite: { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/bayju' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'By the latter half of 639/the spring of 1242 Čormāḡūn had grown incapacitated owing to some paralytic disease and Bāyjū replaced him as commander of the Mongol forces in northwestern Iran and Iraq',
          lang: 'en',
          cite: { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/bayju' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'Seljuk Rum survived in the late thirteenth century as a vassal state of the Mongols, who had already subjugated the Great Seljuk sultanate at Baghdad.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '13' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q4',
          text: 'Bāyjū must take the credit for the consolidation of Mongol rule in Azarbaijan, the area that was later to constitute the heartlands of the empire of the Il-khans, and his campaigns in Anatolia, effectively destroying the Saljuqs’ power, were responsible for dramatic political changes which ultimately facilitated the rise of Ottomans.',
          lang: 'en',
          cite: { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '5' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/bayju' }
        }
      ]
    }
  ]
})
