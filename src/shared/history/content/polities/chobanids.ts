import { definePolity } from '../../schema'

export default definePolity({
  id: 'chobanids',
  names: [
    { text: 'Chobanids', lang: 'en', role: 'primary' },
    {
      text: 'Chupanids',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  polityType: 'emirate',
  start: {
    alts: [
      {
        value: { d: '1335-11-30' },
        cites: [
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '1' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1357' },
        cites: [
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '1' }
          }
        ],
        heldBy: [
          { kind: 'scholar', name: 'Charles Melville', discipline: 'historian' }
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
  regions: ['iran', 'mena'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:tabriz',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '20' }
        }
      ]
    }
  ],
  predecessors: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-melville-zaryab-chobanids',
          loc: { section: 'CHOBANIDS', para: '1' }
        }
      ]
    }
  ],
  cshapes: [
    { set: 'early', code: 1089675 }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Map_of_the_Chobanids_%28maximum_extent%2C_circa_1340%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Chobanids_(maximum_extent,_circa_1340).png',
    credit: { creator: 'Denis Map Server' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'CHOBANIDS (Chupanids, Pers. Čūpānīān), a family of Mongol origin descended from the amir Čobān (or Čūpān, Ar. Jūbān) Noyan. Its members ruled over Azarbaijan, Arrān, and parts of Asia Minor, Mesopotamia, and west central Persia from the death of Abū Saʿīd on 13 Rabīʿ II 736/30 November 1335 until the death of Malek Ašraf, grandson of Čobān, in 758/1357.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '1' }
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
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Čobān’s first four sons, as well as his daughter Baḡdād Ḵātūn, had all been born of the same mother; three other sons, Sīūkšāh, Yāḡī Bāstī/Bastī, and Nowrūz, had been born to him by Kordūčīn, probably his second wife.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '7' }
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
          id: 'q3',
          text: 'Ḥasan(-e) Kūček, aware of the Chobanid loyalties of Sorḡān and Sātī Beg and of their antipathy to Ḥasan(-e) Bozorg, denounced the false Temürtāš and raised Sātī Beg to the throne at the beginning of 739/July-August 1338.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        },
        {
          id: 'q4',
          text: 'Ḥasan(-e) Kūček’s uncles Yāḡī Bāstī and Sorḡān were the first to defect.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '13' }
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
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'The Black Death put the final touches to the miseries of northwestern Persia and left the Chobanids’ successors with the monumental task of repairing the damage.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '20' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    }
  ]
})
