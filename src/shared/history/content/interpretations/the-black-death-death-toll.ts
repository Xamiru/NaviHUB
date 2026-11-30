import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'the-black-death-death-toll',
  about: ['event:black-death'],
  topic: 'casualties',
  positions: [
    {
      id: 'england-about-half',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Robb et al.' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'The demographic effects were catastrophic; the population of England dropped from around 5 million to about half that.',
          lang: 'en',
          cite: {
            source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
            loc: {
              section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12480250/'
          }
        }
      ]
    },
    {
      id: 'europe-in-1911-estimates',
      category: 'scholarly',
      holders: [
        { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'The mortality of the black death was, as is well known, enormous. It is estimated in various parts of Europe at two-thirds or three-fourths of the population in the first pestilence, in England even higher; but some countries were much less severely affected.',
          lang: 'en',
          cite: { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Plague'
          }
        }
      ]
    },
    {
      id: 'hecker-one-fourth-of-europe',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Hecker' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'Hecker calculates that one-fourth of the population of Europe, or 25 millions of persons, died in the whole of the epidemics.',
          lang: 'en',
          cite: { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Plague'
          }
        }
      ]
    },
    {
      id: 'germany-as-much-as-one-third',
      category: 'scholarly',
      holders: [
        {
          kind: 'organization',
          name: 'Library of Congress, Federal Research Division (Germany: A Country Study)'
        }
      ],
      statements: [
        {
          id: 'q4',
          text: 'Despite the lack of a strong central authority, Germany prospered during the fourteenth and fifteenth centuries. Its population increased from about 14 million in 1300 to about 16 million in 1500, even though the Black Death killed as much as one-third of the population in the mid-fourteenth century.',
          lang: 'en',
          cite: {
            source: 'loc-germany-country-study-1995',
            loc: { section: 'The Empire under the Early Habsburgs', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/germany/10.htm' }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
