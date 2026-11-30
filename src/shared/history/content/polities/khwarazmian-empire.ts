import { definePolity } from '../../schema'

export default definePolity({
  id: 'khwarazmian-empire',
  names: [
    { text: 'Khwarazmian Empire', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  polityType: 'empire',
  start: {
    alts: [
      {
        value: { d: '1077', approx: true },
        cites: [
          { source: 'britannica-1911-persia', loc: { section: 'PERSIA', para: '1032' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1231' },
        cites: [
          {
            source: 'iranica-bosworth-jalal-al-din-khwarazmshah-mengubirni',
            loc: { section: 'JALĀL-AL-DIN ḴvĀRAZMŠĀH(I) MENGÜBIRNI', para: '4' }
          },
          {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '6' }
          },
          { source: 'britannica-1911-persia', loc: { section: 'PERSIA', para: '1032' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  prominence: 2,
  cshapes: [
    { set: 'early', code: 63134381 }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Map_of_the_Khwarazmian_Empire.png/1280px-Map_of_the_Khwarazmian_Empire.png',
    page: 'https://commons.wikimedia.org/wiki/File:Map_of_the_Khwarazmian_Empire.png',
    credit: { creator: 'Ktrinko' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In the course of Čengiz Khan’s seven-year campaign to the west, the Khwarazmian empire was overthrown and the cities of Transoxiana, Khorasan and Sistān were taken and usually sacked; wholesale massacres occurred at Marv and Nišāpur.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q2',
          text: 'These rulers were descended from Anushtajin, a Turkish slave of Ghazni, who became cupbearer to the Seljuk Khwarizm.',
          lang: 'en',
          cite: { source: 'britannica-1911-persia', loc: { section: 'PERSIA', para: '1032' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Persia'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q3',
          text: 'In 1138 the third of the line, Atsiz, revolted but was defeated and expelled by Sinjar.',
          lang: 'en',
          cite: { source: 'britannica-1911-persia', loc: { section: 'PERSIA', para: '1032' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Persia'
          }
        },
        {
          id: 'q4',
          text: 'The former of these subdued Khorasan, Rai and Isfahan, while the latter brought practically all Persia under his sway, conquered Bokhara, Samarkand and Otrar, capital of the Karakitai, and had even made himself master of Ghazni when his career was stopped by the hordes of the Mongol Jenghiz Khan.',
          lang: 'en',
          cite: { source: 'britannica-1911-persia', loc: { section: 'PERSIA', para: '1032' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Persia'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'In 1231 the last of his house, Jelal ud-din (Jalaluddin) Mangbarti, or Mango-berti, was banished, and thus the empire of the Khwarizm shahs, which for a brief period had included practically all the lands conquered by the Seljuks, passed away.',
          lang: 'en',
          cite: { source: 'britannica-1911-persia', loc: { section: 'PERSIA', para: '1032' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Persia'
          }
        }
      ]
    }
  ]
})
