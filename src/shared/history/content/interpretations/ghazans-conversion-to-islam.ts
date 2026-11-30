import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'ghazans-conversion-to-islam',
  about: ['event:conversion-of-ghazan-to-islam', 'person:ghazan'],
  topic: 'motives',
  framing: {
    id: 'q1',
    text: 'The matter of the conversion to Islam of the Mongol rulers, notables, and commoners is one of interest and importance.',
    lang: 'en',
    cite: {
      source: 'iranica-amitai-il-khanids-i-dynastic-history',
      loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '30' }
    },
    provenance: {
      via: 'web',
      at: '2026-11-20',
      url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
    }
  },
  positions: [
    {
      id: 'winning-over-muslim-officers',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Reuven Amitai', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'Part of the motivation for this act may have been the desire to win the support of those Mongol officers in both his and Bāydū’s army who had already become Muslims',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        },
        {
          id: 'q3',
          text: 'The depth of Ḡāzān’s commitment to his new religion may be in doubt; an 8th/14th-century Arabic source reports that he considered apostasizing when informed that his desire to marry his father’s widow Bolōḡān Ḵātūn was contrary to Islamic law; eventually a compromise was proposed, and the Khan remained true to his new faith, to the relief of those Muslims in his entourage',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-gazan-khan',
            loc: { section: 'ḠĀZĀN KHAN, MAḤMŪD', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/gazan-khan'
          }
        }
      ]
    },
    {
      id: 'a-double-process-of-islamization',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Reuven Amitai', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'Some scholars have suggested that this was a search for legitimization among the sedentary, mostly Persian-speaking, subjects.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '30' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q5',
          text: 'There is, however, no actual proof for this assertion, and in fact the impression is that the Mongol ruling class was not overly concerned with their image in the eyes of their Muslim or non-Muslim subjects, as opposed to the great importance that they attributed to legitimization among the peoples of steppe origin.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '30' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q6',
          text: 'Mongol conversion seems to have been a double process: individuals among the elite, and a growing movement among the common tribesmen.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '30' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
