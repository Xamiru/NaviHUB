import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'mongol-destruction-of-iran-scale',
  about: [
    'event:mongol-invasion-of-the-khwarazmian-empire',
    'event:siege-of-baghdad-1258',
    'period:mongol-invasions-of-iran'
  ],
  topic: 'casualties',
  framing: {
    id: 'q1',
    text: 'The sources give extraordinary totals for those massacred in the towns of Khorasan',
    lang: 'en',
    cite: {
      source: 'iranica-jackson-mongols-i-the-people',
      loc: { section: 'MONGOLS i. The people', para: '11' }
    },
    provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/mongols' }
  },
  positions: [
    {
      id: 'chroniclers-figures-doubted',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'David O. Morgan', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'Heravī alleges in his local history of Herat (pp. 63, 80) that 1,747,000 men (in addition to women and children) were killed by the Mongols in Nīšāpūr, and 1,600,000 in Herat; while Jūzjānī puts the latter massacre at 2,400,000',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q3',
          text: 'Such statements should not be taken too literally, however.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q4',
          text: 'What cannot be doubted, however, is that the death and destruction was on a scale quite beyond contemporaries’ previous knowledge or experience.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        }
      ]
    },
    {
      id: 'slaughter-unprecedented',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Peter Jackson', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q5',
          text: 'Since Čengiz Khan’s assault on the Khwarazmian empire was designed to avenge the murder of Mongol envoys, it was accompanied by considerable destruction.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q6',
          text: 'Such figures cannot be taken at face value; yet they surely indicate slaughter on a scale unprecedented in the minds of contemporaries.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    },
    {
      id: 'agricultural-damage',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'David O. Morgan', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q7',
          text: 'The effects of Čengīz’s invasion on the agricultural base of Persian society in Khorasan may well have been even more serious, in the long run, than deliberate Mongol destruction in the cities.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        },
        {
          id: 'q8',
          text: 'Qanats were left to decay as peasants fled the onslaught, and irreparable damage to irrigated land could, through neglect as much as through deliberate destruction, occur quite quickly.',
          lang: 'en',
          cite: {
            source: 'iranica-morgan-chinggis-khan',
            loc: { section: 'ČENGĪZ KHAN', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chinggis-khan'
          }
        }
      ]
    },
    {
      id: 'population-fall',
      category: 'scholarly',
      holders: [
        { kind: 'organization', name: 'Library of Congress (country studies)' }
      ],
      statements: [
        {
          id: 'q9',
          text: 'A large number of people, particularly males, were killed; between 1220 and 1258, the population of Iran dropped drastically.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Invasions of the Mongols and Tamerlane', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/10.htm' }
        },
        {
          id: 'q10',
          text: 'Destruction of qanat irrigation systems destroyed the pattern of relatively continuous settlement, producing numerous isolated oasis cities in a land where they had previously been rare.',
          lang: 'en',
          cite: {
            source: 'loc-iran-country-study-1987',
            loc: { section: 'Invasions of the Mongols and Tamerlane', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/iran/10.htm' }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
