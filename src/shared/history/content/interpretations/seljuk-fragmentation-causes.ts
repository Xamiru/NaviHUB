import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'seljuk-fragmentation-causes',
  about: ['event:reign-of-sanjar', 'event:end-of-the-iraq-seljuks'],
  topic: 'causes',
  framing: {
    id: 'q1',
    text: 'Attracted by the wealth of Central Asia as were earlier groups, the Seljuks dominated a wide area from Asia Minor to the western sections of Mawarannahr, in Afghanistan, Iran, and Iraq in the eleventh century. The Seljuk Empire then split into states ruled by various local Turkic and Iranian rulers.',
    lang: 'en',
    cite: { source: 'loc-uzbekistan-country-study-1996', loc: { section: 'Mawarannahr', para: '3' } },
    provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/uzbekistan/3.htm' }
  },
  positions: [
    {
      id: 'tribal-chiefs-and-the-atabeg-system',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Ehsan Yarshater' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'After Malekšāh’s death, however, internal strife began to set in, and the Turkish tribal chiefs’ tendencies to claim a share of the power, and the practice of the Saljuqid sultans to appoint the tutors (atābaks) of their children as provincial governors, who often became enamored of their power and independence, tended to create multiple power centers.',
          lang: 'en',
          cite: {
            source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
            loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '9' }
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
      id: 'the-challenge-to-each-new-sultan-and-the-caliphs-revival',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Deborah G. Tor' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'Throughout his reign Sanjar’s supremacy was challenged upon the death of each subordinate sultan in the west.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        },
        {
          id: 'q4',
          text: 'Indeed, one of the threats to Saljuq rule, which first arose during Sanjar’s long reign, was the – ultimately successful – attempt of the caliphs in Baghdad to resurrect the political power of the ʿAbbasid caliphate through weakening their Saljuq opponents.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        }
      ]
    },
    {
      id: 'the-revival-of-caliphal-power-as-saljuq-decline',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Clifford Edmund Bosworth' }
      ],
      statements: [
        {
          id: 'q5',
          text: 'As the Great Saljuqs became involved in internecine succession warfare during the 6th/12th century and their empire became subject to the rival pressures of semi-independent atabeg dynasties in Persia, Armenia, and Syria, the effective political power of the ʿAbbasids revived pari passu with Saljuq decline.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-abbasid-caliphate',
            loc: { section: 'ʿABBASID CALIPHATE', para: '21' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/abbasid-caliphate'
          }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
