import { definePerson } from '../../schema'

export default definePerson({
  id: 'ghiyath-al-din-muhammad',
  names: [
    { text: 'Ghiyath al-Din Muhammad', lang: 'en', role: 'primary' },
    {
      text: 'Ḡīāṯ-al-Dīn Moḥammad',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } }
      ]
    },
    { text: 'غیاث‌الدین محمد غوری', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1203' },
        cites: [
          { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } },
          {
            source: 'iranica-hambly-delhi-sultanate-i',
            loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia', 'iran'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Ghurid sultan at Fīrūzkūh',
      polity: 'polity:ghurid-dynasty',
      start: {
        alts: [
          {
            value: { d: '1163' },
            cites: [
              { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1203' },
            cites: [
              { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } }
      ]
    }
  ],
  family: [
    {
      person: 'person:muizz-al-din-muhammad-of-ghur',
      rel: 'sibling',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Minaret_Jam_ghor_Afghanistan.jpg/1280px-Minaret_Jam_ghor_Afghanistan.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Minaret_Jam_ghor_Afghanistan.jpg',
    credit: { creator: 'AhmadElhan' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Under the two brothers Ḡīāṯ-al-Dīn and Moʿezz-al-Dīn in Fīrūzkūh and Ḡazna respectively (558-99 /1163-1203 and 569-99/1173-1203), the Ghurid empire reached its greatest territorial extent and apogee of power.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'In the west, Ḡīāṯ-al-Dīn, often in concert with his brother, extended his suzerainty over the maleks of Nīmrūz or Sīstān and even over the Kermān branch of the Saljuqs.',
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
      kind: 'works',
      quotes: [
        {
          id: 'q3',
          text: 'Fīrūzkūh was originally founded by Qoṭb-al-Dīn Moḥammad as the seat of his appendage of Waršāda, continued as the capital of ʿAlāʾ-al-Dīn Ḥosayn, and then expanded by the building activity of Ḡīāṯ-al-Dīn Moḥammad b. Bahāʾ-al–Dīn Sām (Jūzjānī, I, pp. 335-36, 353, tr. I, pp. 339, 370), which included the famed minaret of Jām, which was constructed either at the fortress of Fīrūzkūh itself or nearby.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    }
  ]
})
