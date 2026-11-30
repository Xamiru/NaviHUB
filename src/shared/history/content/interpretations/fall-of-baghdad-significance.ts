import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'fall-of-baghdad-significance',
  about: ['event:siege-of-baghdad-1258', 'polity:abbasid-caliphate'],
  topic: 'significance',
  positions: [
    {
      id: 'end-of-the-classical-caliphate',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Abbas Zaryab', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'The capture of Baghdad by Hülegü was a momentous event that shook the Muslim world.',
          lang: 'en',
          cite: {
            source: 'iranica-iraq-ii-iii-mongols-to-safavids',
            loc: { section: 'IRAQ ii – iii. FROM THE MONGOLS TO THE SAFAVIDS', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/iraq-iii-mongols-to-safavids/'
          }
        }
      ]
    },
    {
      id: 'caliphate-continued-in-cairo',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Reuven Amitai', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'The caliph al-Mostaʿṣem was executed, and the Abbasid caliphate was virtually extinguished. Nevertheless, a scion of the dynasty eventually made his way to Syria, where the Mamluk sultan had him crowned as caliph (1261), thereby inaugurating a puppet caliphate that gave the sultanate a certain legitimacy, at least in its war against the Mongols.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    },
    {
      id: 'city-already-in-decline',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Abbas Zaryab', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'The Mongol capture of Baghdad in 1258 came at a time when Persian influence was on the rise but the city as a whole in decline.',
          lang: 'en',
          cite: {
            source: 'iranica-iraq-ii-iii-mongols-to-safavids',
            loc: { section: 'IRAQ ii – iii. FROM THE MONGOLS TO THE SAFAVIDS', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/iraq-iii-mongols-to-safavids/'
          }
        }
      ]
    },
    {
      id: 'shiite-welcome',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'George E. Lane', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'The invasion by Hülegü (Hulāgu, q.v.) was spurred on, some said, by Persians who co-operated with him',
          lang: 'en',
          cite: {
            source: 'iranica-iraq-ii-iii-mongols-to-safavids',
            loc: { section: 'IRAQ ii – iii. FROM THE MONGOLS TO THE SAFAVIDS', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/iraq-iii-mongols-to-safavids/'
          }
        },
        {
          id: 'q5',
          text: 'That the Shiʿites welcomed the toppling of the ʿAbbasid dynasty is well attested by the “treachery” of the caliph’s minister Ebn al-ʿAlqami in the sparing of the lives of the Shiʿite clergy in Baghdad and the readiness of the mainly Shiʿite inhabitants of Ḥella and Najaf to welcome the Mongol armies',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
