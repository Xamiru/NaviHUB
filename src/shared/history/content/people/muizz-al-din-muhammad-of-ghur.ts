import { definePerson } from '../../schema'

export default definePerson({
  id: 'muizz-al-din-muhammad-of-ghur',
  names: [
    { text: 'Muizz al-Din Muhammad of Ghur', lang: 'en', role: 'primary' },
    {
      text: 'Moʿezz-al-Dīn Moḥammad',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
      ]
    },
    {
      text: 'Shahābuddīn G̲h̲orī',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-name-authority-muizz-al-din-muhammad-of-ghur',
          loc: { section: 'MARC fields 046 and 100' }
        }
      ]
    },
    {
      text: 'Muhammad of Ghor',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-pakistan-country-study-1994',
          loc: { section: 'ISLAM IN INDIA', para: '3' }
        }
      ]
    },
    { text: 'معزالدین محمد غوری', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1206-03-15' },
        cites: [
          {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '2' }
          },
          {
            source: 'loc-name-authority-muizz-al-din-muhammad-of-ghur',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  regions: ['south-asia', 'iran'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Ghurid sultan at Ghazni',
      polity: 'polity:ghurid-dynasty',
      start: {
        alts: [
          {
            value: { d: '1173' },
            cites: [
              { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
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
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } }
      ]
    },
    {
      title: 'Supreme Ghurid sultan',
      polity: 'polity:ghurid-dynasty',
      start: {
        alts: [
          {
            value: { d: '1203' },
            cites: [
              { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '7' } },
              { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '10' } }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1206-03-15' },
            cites: [
              {
                source: 'iranica-zaidi-aybak-qotb-al-din',
                loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '2' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '10' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Silver_coin_of_Muhammad_of_Ghor%2C1173-1206.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Silver_coin_of_Muhammad_of_Ghor,1173-1206.jpg',
    credit: { creator: 'SpeakingArch' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Moʿezz-al-Dīn, installed at Ḡazna since 569/1173-74 with the title also of sultan, began raiding through the Gomal Pass into India, capturing Moltān and Uččh (570/1175) and compelling the Sumerās in Lower Sind to acknowledge his suzerainty (578/1182).',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '9' } },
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
          text: 'During the last quarter of the twelfth century, Muhammad of Ghor invaded the Indo-Gangetic Plain, conquering in succession Ghazni, Multan, Sindh, Lahore, and Delhi.',
          lang: 'en',
          cite: {
            source: 'loc-pakistan-country-study-1994',
            loc: { section: 'ISLAM IN INDIA', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/pakistan/5.htm' }
        },
        {
          id: 'q3',
          text: 'Moʿezz-al-Dīn’s last years had been characterized by failure in the west.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/ghurids'
          }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q4',
          text: 'Moʿezz-al–Dīn escaped personally, but all Khorasan except Herāt was lost, and a year or so later the sultan was assassinated in India.',
          lang: 'en',
          cite: { source: 'iranica-bosworth-ghurids', loc: { section: 'GHURIDS', para: '10' } },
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
