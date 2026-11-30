import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'seljuks-and-iranian-statecraft',
  about: ['polity:great-seljuk-empire', 'polity:ghaznavid-empire'],
  topic: 'nature',
  positions: [
    {
      id: 'turkish-soldiers-persian-administrators',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Ehsan Yarshater', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'Military commands remained in the hands of the Turkish generals, while administration was carried out by Persians, a pattern that continued for many centuries.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-3'
          }
        }
      ]
    },
    {
      id: 'persian-offices-held-by-persians-under-the-ghaznavids',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Clifford Edmund Bosworth', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'The offices of vizier, treasurer, chief secretary, head of the war department, etc., were the preserves of Persians, and no Turks are recorded as ever having held them.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '14' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
