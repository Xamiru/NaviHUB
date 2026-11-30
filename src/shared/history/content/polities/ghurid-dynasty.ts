import { definePolity } from '../../schema'

export default definePolity({
  id: 'ghurid-dynasty',
  names: [
    { text: 'Ghurid dynasty', lang: 'en', role: 'primary' },
    {
      text: 'Ghurids',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '1' } }
      ]
    },
    {
      text: 'Āl-e Šansab',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '1' } }
      ]
    }
  ],
  researched: '2026-11-21',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '1149', approx: true },
        cites: [
          {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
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
          { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '11' } },
          {
            source: 'iranica-hambly-delhi-sultanate-i',
            loc: { section: 'DELHI SULTANATE i. Political and cultural history', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia', 'iran'],
  prominence: 2,
  cshapes: [
    { set: 'early', code: 199443 }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'The constituting of the Ghurid empire was a remarkable achievement for a family of petty chiefs from a backward region like Ḡūr, which henceforth was to play no significant role in Islamic history.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '12' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        },
        {
          id: 'q2',
          text: 'GHURIDS (or Āl-e Šansab), a medieval Islamic dynasty of the eastern Iranian lands.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '1' } },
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
          text: 'The Ghurids came from the Šansabānī family.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        },
        {
          id: 'q4',
          text: 'There were at least three raids by the early Ghaznavids into Ḡūr, led by Sultan Maḥmūd and his son Masʿūd, in the first decades of the 5th/11th century; these introduced Islam and brought Ḡūr into a state of loose vassalage to the sultans',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q5',
          text: 'ʿAlāʾ-al-Dīn Ḥosayn’s expansionist policies raised the Ghurids into a power of significance well beyond Ḡūr itself.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q6',
          text: 'The sultans were generous patrons of the Persian literary traditions of Khorasan, and latterly fulfilled a valuable role as transmitters of this heritage to the newly conquered lands of northern India, laying the foundations for the essentially Persian culture which was to prevail in Muslim India until the 19th century.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '14' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        },
        {
          id: 'q7',
          text: 'Although the Ghurid empire was not a durable one, it seems possible to speak of a distinct Ghurid ethos and culture.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '13' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Jam_minaret_ghor_province_Afghanistan.jpg/1280px-Jam_minaret_ghor_province_Afghanistan.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Jam_minaret_ghor_province_Afghanistan.jpg',
    credit: { creator: 'AhmadElhan' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
