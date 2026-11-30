import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'ain-jalut-significance',
  about: ['event:battle-of-ain-jalut'],
  topic: 'significance',
  positions: [
    {
      id: 'stopped-the-mongol-advance',
      category: 'scholarly',
      holders: [
        { kind: 'organization', name: 'Library of Congress (country studies)' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'In 1260, the Egyptian ruler, Qutuz, and his forces stopped the Mongol advance across the Arab world at the battle of Ayn Jalut in Palestine.',
          lang: 'en',
          cite: {
            source: 'loc-egypt-country-study-1990',
            loc: { section: 'Historical Setting', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/egypt/4.htm' }
        },
        {
          id: 'q2',
          text: 'Because of this victory, Islamic civilization could continue to flourish when Baghdad, the capital of the Abbasid caliphate, fell to the Mongols.',
          lang: 'en',
          cite: {
            source: 'loc-egypt-country-study-1990',
            loc: { section: 'Historical Setting', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/egypt/4.htm' }
        },
        {
          id: 'q3',
          text: 'Only the Mamluks of Egypt, the "divine winds" of Japan, and the Mongols\' own legal tradition--the need to elect a new khan--halted the inexorable Mongol advances.',
          lang: 'en',
          cite: { source: 'loc-mongolia-country-study-1989', loc: { section: 'History', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/3.htm' }
        }
      ]
    },
    {
      id: 'minor-reverse',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Peter Jackson', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'Hulāgu had advanced into Syria when the news of the qaghan’s death prompted him to withdraw to Azarbaijan, and the rump force he left in Palestine was overwhelmed by the Mamluks at ʿAyn Jālut in Galilee (658/1260).',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q5',
          text: 'This relatively minor reverse coincided almost exactly with the collapse of the unitary Mongol empire, though without in any way contributing to it.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
