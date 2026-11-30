import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'battle-of-manzikert-significance',
  about: ['event:battle-of-manzikert'],
  topic: 'significance',
  positions: [
    {
      id: 'the-turning-point-that-opened-anatolia',
      category: 'scholarly',
      holders: [
        { kind: 'organization', name: 'Library of Congress (country studies)' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'Within ten years of the Battle of Manzikert, the Seljuks had won control of most of Anatolia.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    },
    {
      id: 'a-disaster-but-not-aimed-at-destroying-byzantium',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Claude Cahen', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'Cahen (“Mantzikert,” p. 622) does not believe that Alp Arslān intended the destruction of the Byzantine empire, but the defeat, capture, and subsequent deposition of the emperor were disastrous for the Byzantine cause.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        }
      ]
    },
    {
      id: 'turks-already-roamed-anatolia-before-and-after',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Andrew Peacock', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'For at least four decades before the Battle of Manzikert in 1071 (Hillenbrand, 2007, pp. 3-25) when the Byzantine Emperor Romanus IV Diogenes (r. 1068-71) was defeated and captured by Alp Arslān, Turks had ranged over eastern Anatolia with more or less impunity, in search of plunder and pasture.',
          lang: 'en',
          cite: {
            source: 'iranica-peacock-saljuqs-iii-saljuqs-of-rum',
            loc: { section: 'SALJUQS iii. SALJUQS OF RUM', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/saljuqs-iii'
          }
        }
      ]
    }
  ],
  researched: '2026-11-21'
})
