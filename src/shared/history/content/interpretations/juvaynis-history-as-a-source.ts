import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'juvaynis-history-as-a-source',
  about: ['person:ata-malik-juvayni'],
  topic: 'historiography',
  positions: [
    {
      id: 'accommodating-servant',
      category: 'scholarly',
      holders: [
        { kind: 'school', name: 'Critics of Jovayni (Ayalon, Lewisohn)' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'Jovayni has come under intense scrutiny from critics (e.g., see Ayalon, no. IVa, p. 133; Lewisohn, pp. 58-62) who were not always sympathetic to his apparently accommodating attitude to the “scourge from the East,” and suspicious of his less than reprehensive posture towards the Mongols.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        }
      ]
    },
    {
      id: 'court-historian-with-genuine-admiration',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'George E. Lane', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'If ʿAṭā-Malek’s great historical work betrays a certain bias toward the Chingizid Toluids under whom he operated, it may only be indicative of the purely human tendency to self-justification rather than evidence of pressure to sanitize his masters, let alone follow a particular party line.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        },
        {
          id: 'q3',
          text: 'ʿAṭā-Malek’s praise for many of the qualities of the new rulers would appear to have gone beyond the usual extravagant plaudits and panegyric flattery, which were the norm in the courts of the time, and suggest genuine admiration.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-jovayni-ala-al-din',
            loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jovayni-ala-al-din'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
