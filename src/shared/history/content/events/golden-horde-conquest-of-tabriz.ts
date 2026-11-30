import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'golden-horde-conquest-of-tabriz',
  names: [
    { text: 'Golden Horde conquest of Tabriz', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'invasion',
  start: {
    alts: [
      {
        value: { d: '1357' },
        cites: [
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '19' }
          },
          {
            source: 'iranica-jackson-golden-horde',
            loc: { section: 'GOLDEN HORDE', para: '3' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Charles Melville', discipline: 'historian' },
          { kind: 'scholar', name: 'Peter Jackson', discipline: 'historian' }
        ]
      },
      {
        value: { d: '1356' },
        cites: [
          {
            source: 'iranica-limbert-inju-dynasty',
            loc: { section: 'INJU DYNASTY', para: '16' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'John W. Limbert', discipline: 'historian' }
        ]
      }
    ]
  },
  regions: ['iran', 'russia-central-asia'],
  prominence: 2,
  places: [
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '19' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:golden-horde',
      cites: [
        { source: 'iranica-jackson-golden-horde', loc: { section: 'GOLDEN HORDE', para: '3' } }
      ]
    },
    {
      ref: 'polity:chobanids',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '19' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:malek-ashraf',
      role: 'victim',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '19' }
        }
      ]
    },
    {
      name: 'Jānī Beg',
      role: 'commander',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '19' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:chobanid-rule-in-azerbaijan', rel: 'preceded-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Jānibeg, khan of the Mongols of the Golden Horde (q.v.) in the Pontic steppe, which had long coveted Azarbaijan and other territories south of the Caucasus, defeated and killed the Chobanid Malek Ašraf, occupying Tabriz and forcing Ovays to recognize his overlordship.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Despite launching a series of invasions south of the Caucasus (1261-63, 1265, 1266-67, 1279-80, 1288, 1290, 1301, 1319, 1335-36), the khans of the Golden Horde failed to make any real headway against the Il-khans for almost a century.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-golden-horde',
            loc: { section: 'GOLDEN HORDE', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/golden-horde'
          }
        },
        {
          id: 'q3',
          text: 'During that time a great exodus from Azarbaijan was reported; many people sought refuge in the lands north of the Kor, which were governed by Jānī Beg of the Golden Horde.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The khan died shortly after returning to the north, and his son Berdibeg, whom he had left in command in Azarbaijan, hurried off to secure the succession, though he reigned only briefly.',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'One of Ašraf’s former officers named Aḵičoq (Aḵičuq) now usurped control in Tabriz (1357).',
          lang: 'en',
          cite: { source: 'iranica-jackson-jalayerids', loc: { section: 'JALAYERIDS', para: '5' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jalayerids'
          }
        },
        {
          id: 'q6',
          text: 'But his son and successor Berdibeg (Berdi Bēg) withdrew to Sarai and was murdered in 1359.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-golden-horde',
            loc: { section: 'GOLDEN HORDE', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/golden-horde'
          }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1357' },
            cites: [
              {
                source: 'iranica-melville-zaryab-chobanids',
                loc: { section: 'CHOBANIDS', para: '19' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Jānī Beg was persuaded to invade in the late spring of 758/1357.',
        lang: 'en',
        cite: {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '19' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/chobanids'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/JaniBeg.jpg/1280px-JaniBeg.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:JaniBeg.jpg',
    credit: { creator: 'Abraham Cresques' },
    license: { id: 'public-domain' }
  }
})
