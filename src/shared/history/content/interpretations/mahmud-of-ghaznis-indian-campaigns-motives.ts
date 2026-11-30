import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'mahmud-of-ghaznis-indian-campaigns-motives',
  about: ['event:mahmud-of-ghaznis-indian-campaigns', 'person:mahmud-of-ghazni'],
  topic: 'motives',
  positions: [
    {
      id: 'plunder-rather-than-conversion',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Mohammad Habib', discipline: 'historian' },
        { kind: 'scholar', name: 'Clifford Edmund Bosworth', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'The Sultans’ achievements as hammer of the infidels were zealously publicized throughout the lands as far as Baghdad, but, as Muhammad Habib pointed out (pp. 81 ff.), Maḥmūd’s aims were essentially secular and confiscatory, not the conversion of souls.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghaznavids', loc: { section: 'GHAZNAVIDS', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghaznavids'
          }
        },
        {
          id: 'q2',
          text: 'Within India itself, no long-term, mass conversion of the Hindus to Islam can have been envisaged.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        }
      ]
    },
    {
      id: 'enforce-islam-and-enrich-the-court',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Ehsan Yarshater', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'Having secured his northern borders, he could concentrate on his raids on the Indian plains of Punjab and Sind to enforce Islam and at the same time enrich his own court with considerable booty and numerous Indian slaves.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        }
      ]
    },
    {
      id: 'hammer-of-the-infidels',
      category: 'popular',
      holders: [
        { kind: 'public', name: 'Muslims of the Indian subcontinent' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'Some modern critics have accused him of latent greed and thirst for plunder as the real motives of his invasion of India, where he left mostly local princes in charge as tributaries; but the Muslims of the subcontinent generally express a high opinion of him as a fighter for Islam.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-2',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 2)', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/iran-ii2-islamic-period-page-2/'
          }
        },
        {
          id: 'q5',
          text: 'In Pakistan, Bangladesh, and Muslim India today, Maḥmud retains his role as founding father of the faith in the subcontinent, and few have dared to challenge this; when Mohammad Habib, a Marxist professor at Aligarh Muslim University, in 1926 published his book Sultan Mahmud of Ghaznin stressing materialist desires for plunder rather than religious zeal as the motive behind the raids into India, he brought down on himself a torrent of obloquy',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
