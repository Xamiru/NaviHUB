import { definePerson } from '../../schema'

export default definePerson({
  id: 'ala-al-din-husayn',
  names: [
    { text: 'Ala al-Din Husayn', lang: 'en', role: 'primary' },
    {
      text: 'ʿAlāʾ-al-Dīn Ḥosayn Jahānsūz',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
        }
      ]
    },
    {
      text: 'Jahānsūz',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
        }
      ]
    },
    { text: 'علاءالدین حسین جهانسوز', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1161' },
        cites: [
          {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
          },
          {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia', 'iran'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Ghurid sultan',
      polity: 'polity:ghurid-dynasty',
      start: {
        alts: [
          {
            value: { d: '1149' },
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
            value: { d: '1161' },
            cites: [
              {
                source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
                loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
          loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
        }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Ḡazna was now given over to a frightful sacking by ʿAlāʾ-al-dīn, which earned him the sobriquet of “the World-Incendiary” (Jahānsūz).',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        },
        {
          id: 'q2',
          text: 'ʿALĀʾ-AL-DĪN ḤOSAYN B. ʿEZZ-AL-DĪN ḤOSAYN, called JAHĀNSŪZ, Ghurid sultan and the first ruler of the Šansabānī family to make the Ghurids a major power in the eastern Islamic world (544-56/1149-61).',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '1' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'ʿAlāʾ-al-dīn now assumed command of Bahāʾ-al-dīn Sām’s army and marched into Zamīn Dāvar (the region of modern Qandahār).',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '2' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        },
        {
          id: 'q4',
          text: 'In 547/1152 he ceased paying tribute to Sanǰar and advanced westwards from Fīrūzkūh down the Harī-rūd valley against Herat.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '3' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        }
      ]
    },
    {
      kind: 'later-life',
      quotes: [
        {
          id: 'q5',
          text: 'The last years of his life, up to his death in 556/1161, were devoted to extending Šansabānī authority into Ḡaṛčestān, Ṭoḵārestān, and Bāmīān in the north, and into Zamīn Dāvar in the south.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        },
        {
          id: 'q6',
          text: 'It also appears that, during this period, ʿAlāʾ-al-dīn favorably entertained the propaganda of Ismaʿili missionaries (doʿāt) from Alamūt in northern Persia.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-ala-al-din-hosayn-jahansuz',
            loc: { section: 'ʿALĀʾ-AL-DĪN ḤOSAYN JAHĀNSŪZ', para: '4' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ala-al-din-hosayn'
          }
        }
      ]
    }
  ]
})
