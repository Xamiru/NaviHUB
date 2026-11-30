import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'qiyama-at-alamut',
  names: [
    { text: 'Qiyama at Alamut', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'religious',
  start: {
    alts: [
      {
        value: { d: '1164-08-08' },
        cites: [
          { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:alamut',
      cites: [
        { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:nizari-ismaili-state',
      cites: [
        { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:hasan-ii',
      role: 'leader',
      cites: [
        { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:fall-of-alamut',
      rel: 'related',
      cites: [
        { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The most important event of Ḥasan II’s brief reign was his declaration of the qiāma (the Resurrection), which initiated a new phase in the history of the Nezāris of the Alamut period (483-654/1090-1256).',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Left without a manifest Imam since Nezār b. al-Mostanṣer’s death in 488/1095, the Nezāris had acknowledged Moḥammad b. Bozorg-Omid and his predecessors at Alamut merely as dāʿis and ḥojjas, or chief representatives, of their hidden Imams.',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q3',
          text: 'By declaring the qiāma Ḥasan II had in effect announced the Last Day, when mankind would be judged and committed forever to either Paradise or Hell.',
          lang: 'en',
          cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/hasan-ii'
          }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1164-08-08' },
            cites: [
              { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q4',
        text: 'After making careful preparations, in a solemn ceremony at Alamut on 17 Ramażān 559/8 August 1164 in the presence of representatives from different Nezāri territories who had been summoned there, Ḥasan II delivered a ḵoṭba and passed on new instructions from the hidden Nezāri Imam; according to these instructions the Nezāris had now been brought to the qiāma—the Resurrection was upon them.',
        lang: 'en',
        cite: { source: 'iranica-daftary-hasan-ii', loc: { section: 'ḤASAN II', para: '2' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/hasan-ii'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/2008iran._Iran%2C_Alamut_Castle_%282573255326%29.jpg/1280px-2008iran._Iran%2C_Alamut_Castle_%282573255326%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:2008iran._Iran,_Alamut_Castle_(2573255326).jpg',
    credit: { creator: 'Ninara' },
    license: { id: 'cc-by', version: '2.0', url: 'https://creativecommons.org/licenses/by/2.0' }
  }
})
