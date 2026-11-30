import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'sarbadars-nature',
  about: ['event:sarbadar-revolt', 'polity:sarbadars'],
  topic: 'nature',
  framing: {
    id: 'q1',
    text: 'There is not enough evidence to bring into sharp focus every aspect of the political and social history of the Sarbedār state.',
    lang: 'en',
    cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '3' } },
    provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/sarbedars' }
  },
  positions: [
    {
      id: 'republic-of-brigands',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'V. F. Büchner' },
        { kind: 'scholar', name: 'R. Grousset' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'Born out of a popular rebellion in which no one family had a hereditary monopoly on power, this state has been called a “republic of brigands”',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      id: 'shiite-republic',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Mazzaoui' },
        { kind: 'scholar', name: 'Roemer' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'Based on the Mahdist tendencies of the movement, some scholars have labeled it a “Shiʿite republic”',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      id: 'landowners-and-class-struggle',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'A. M. Belenitskiĭ' },
        { kind: 'scholar', name: 'I. P. Petrushevskiĭ' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'Two historians have argued against the reductionist views of V. F. Büchner and R. Grousset.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        },
        {
          id: 'q5',
          text: 'A. M. Belenitskiĭ (p. 115) proposed that the middle-class landowners had played a leading role in the early days of the movement, and I. P. Petrushevskiĭ (1956, pp. 124-24; idem, 1960, pp. 409-71) suggested that the Sarbedār movement was part of the class struggle of the peasantry and the urban lower classes against the rural and urban aristocracy.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    },
    {
      id: 'a-move-towards-autonomy',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Denise Aigle', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q6',
          text: 'A more widely accepted understanding is that the Sarbedār movement was a move toward political and administrative autonomy at the time the Il-Khanid regime was faced with disintegration',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        },
        {
          id: 'q7',
          text: 'In a sense, the uprising can be taken to imply that certain social classes, who so far had somehow managed to keep up with socio-economic pressures under the Il-Khanids, now felt threatened.',
          lang: 'en',
          cite: { source: 'iranica-aigle-sarbedars', loc: { section: 'SARBEDĀRS', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/sarbedars'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
