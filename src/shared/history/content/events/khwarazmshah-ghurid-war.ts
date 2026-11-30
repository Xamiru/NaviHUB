import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'khwarazmshah-ghurid-war',
  names: [
    { text: 'Khwarazmshah-Ghurid war', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1190' },
        cites: [
          {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1215' },
        cites: [
          { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '11' } }
        ]
      }
    ]
  },
  regions: ['iran', 'south-asia'],
  prominence: 2,
  places: [
    {
      ref: 'place:herat',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '10' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ghurid-dynasty',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'polity:khwarazmian-empire',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'polity:qara-khitai',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'polity:abbasid-caliphate',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    }
  ],
  sides: [
    {
      key: 'ghurids',
      name: 'The Ghurids',
      polity: 'polity:ghurid-dynasty',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      key: 'khwarazmshahs',
      name: 'The Ḵᵛārazmšāhs',
      polity: 'polity:khwarazmian-empire',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:ghiyath-al-din-muhammad',
      role: 'leader',
      side: 'ghurids',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'person:muizz-al-din-muhammad-of-ghur',
      role: 'leader',
      side: 'ghurids',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'person:tekish',
      role: 'leader',
      side: 'khwarazmshahs',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'person:muhammad-ii-of-khwarazm',
      role: 'leader',
      side: 'khwarazmshahs',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '10' } }
      ]
    },
    {
      name: 'Solṭānšāh',
      role: 'commander',
      side: 'khwarazmshahs',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:rise-of-the-khwarazmshahs',
      rel: 'preceded-by',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    {
      ref: 'event:khwarazmshah-qara-khitai-war',
      rel: 'related',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '10' } }
      ]
    },
    {
      ref: 'event:mongol-invasion-of-the-khwarazmian-empire',
      rel: 'related',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '11' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Ḡīāṯ-al–Dīn was broadly concerned with expansion westwards into Khorasan and with checking the ambitions there of the Ḵwārazmšāhs, whilst Moʿezz-al-Dīn led raids into India.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        },
        {
          id: 'q2',
          text: 'The Ḵᵛārazmšāhs aimed at capturing Khorasan, backed at times by their suzerains the pagan Qara Khitay.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'The Ghurids adopted the role of defenders of Sunnism.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        },
        {
          id: 'q4',
          text: 'Ḡīāṯ-al-Dīn was admitted to al-Nāṣer’s fotūwa order, and the caliph more than once urged the Ghurids to halt the advance into western Persia of the Ḵᵛārazmšāhs',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'Around 1200, most Ghorid lands came into the hands of the Khwarazm Turks who had invaded from Central Asia across the Amu Darya.',
          lang: 'en',
          cite: {
            source: 'loc-afghanistan-country-study-2001',
            loc: { section: 'Ghaznavid and Ghorid Rule', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/afghanistan/8.htm' }
        },
        {
          id: 'q6',
          text: 'The sultans’ military strength was based on both the indigenous Ḡūrī mountaineers and Ḵaljīs from eastern Afghanistan plus the recruitment of Turkish military slaves, but these resources were not in the end adequate to withstand the Ḵᵛārazmšāhs, who had the manpower resources of the Inner Asian steppes behind them.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '12' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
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
            value: { d: '1215' },
            cites: [
              { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '11' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'The last Ghurids were puppets of the Ḵᵛārazmšāhs, until in 612/1215 ʿAlāʾ-al–Dīn Moḥammad deposed the last sultan in Fīrūzkūh; the Bāmīān line was likewise suppressed; and Yïldïz was driven out of Ḡazna.',
        lang: 'en',
        cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '11' } },
        provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/ghurids' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Ghurids1200.png/1280px-Ghurids1200.png',
    page: 'https://commons.wikimedia.org/wiki/File:Ghurids1200.png',
    credit: { creator: 'Gabagool' },
    license: { id: 'cc-by', version: '3.0', url: 'https://creativecommons.org/licenses/by/3.0' }
  }
})
