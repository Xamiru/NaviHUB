import { definePerson } from '../../schema'

export default definePerson({
  id: 'tekish',
  names: [
    { text: 'Tekish', lang: 'en', role: 'primary' },
    {
      text: 'ʿAlāʾ-al-Din Tekiš',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } }
      ]
    },
    {
      text: 'Tekeš',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    },
    { text: 'تکش خوارزمشاه', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1200' },
        cites: [
          { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Khwarazmshah',
      polity: 'polity:khwarazmian-empire',
      start: {
        alts: [
          {
            value: { d: '1172-03-07' },
            cites: [
              {
                source: 'iranica-bosworth-il-arslan',
                loc: { section: 'IL-ARSLĀN', para: '3' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1200' },
            cites: [
              { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '3' } },
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } }
      ]
    }
  ],
  family: [
    {
      person: 'person:muhammad-ii-of-khwarazm',
      rel: 'child',
      cites: [
        {
          source: 'iranica-yarshater-iran-ii2-islamic-period-page-3',
          loc: { section: 'IRAN ii. IRANIAN HISTORY (2) Islamic period (page 3)', para: '10' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Gold_coin_of_the_Khwarazmshah_Tekish.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Gold_coin_of_the_Khwarazmshah_Tekish.jpg',
    credit: { institution: 'Classical Numismatic Group' },
    license: { id: 'cc-by-sa', version: '3.0', url: 'https://creativecommons.org/licenses/by-sa/3.0/' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'An expedition by the Ḵᵛārazmšāh Tekeš b. Īl Arslān against Bukhara took place in 578/1182',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-bukhara-ii-from-the-arab-invasions-to-the-mongols',
            loc: { section: 'BUKHARA ii. From the Arab Invasions to the Mongols', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/bukhara-ii'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Turkish amirs in Herāt and Balḵ were humbled, but the main thrust of Ḡīāṯ-al-Dīn’s efforts was in western Khorasan, where the Ghurid came to clash with the Ḵᵛārazmšāhs under Il-Arslan and Tekeš.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '8' } },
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
