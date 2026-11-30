import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'oghuz-revolt-causes',
  about: ['event:oghuz-revolt-and-captivity-of-sanjar'],
  topic: 'causes',
  framing: {
    id: 'q1',
    text: 'The fractiousness of Sanjar’s Turkmen allies and ostensible subjects was responsible for two defeats, the only military defeats that Sanjar ever suffered, and the second defeat brought about his spectacular downfall.',
    lang: 'en',
    cite: { source: 'iranica-tor-sanjar', loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '13' } },
    provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/sanjar' }
  },
  positions: [
    {
      id: 'the-treachery-and-fractiousness-of-sanjars-commanders',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Deborah G. Tor' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'No one, least of all the Ḡozz themselves, had expected Sanjar to lose this battle, and it was the treachery and fractiousness of his own military commanders that led to the sultan’s downfall',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '17' }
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
      id: 'friction-over-central-control-and-taxation',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Clifford Edmund Bosworth' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'The policy of the Great Saljuq sultans came to be to direct as many as possible of these anarchic and undisciplined Turkman bands beyond the empire’s boundaries, to Transcaucasia, to Syria, and to Armenia and Anatolia; in this latter region, the sons of the Saljuq Solaymān b. Qotalmeš b. Arslān Esrāʾil succeeded, essentially with Turkman support, in founding the Saljuq sultanate of Rum based on Konya.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-golden-gozz', loc: { section: 'ḠOZZ', para: '34' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/gozz' }
        },
        {
          id: 'q4',
          text: 'A similar process took place in Khorasan during the 12th century. There, friction between on one hand the Saljuq administration, concerned to extend the authority of the central government over nomadic Ḡozz elements and, above all, to subject them to taxation, and on the other hand the still tribally organized Ḡozz, was at its most acute.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-golden-gozz', loc: { section: 'ḠOZZ', para: '34' } },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/gozz' }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
