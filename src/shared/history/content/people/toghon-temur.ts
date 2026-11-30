import { definePerson } from '../../schema'

export default definePerson({
  id: 'toghon-temur',
  names: [
    { text: 'Toghon Temür', lang: 'en', role: 'primary' },
    {
      text: 'Shundi',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-name-authority-toghon-temur',
          loc: { section: 'MARC fields 046 and 100' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1320' },
        cites: [
          {
            source: 'loc-name-authority-toghon-temur',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1370' },
        cites: [
          {
            source: 'loc-name-authority-toghon-temur',
            loc: { section: 'MARC fields 046 and 100' }
          },
          {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Yuan Dynasty', para: '6' }
          }
        ]
      }
    ]
  },
  regions: ['east-asia'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Emperor of the Yuan dynasty',
      polity: 'polity:yuan-dynasty',
      start: {
        alts: [
          {
            value: { d: '1333' },
            cites: [
              { source: 'britannica-1911-china', loc: { section: 'CHINA: History' } }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1368' },
            cites: [
              { source: 'britannica-1911-china', loc: { section: 'CHINA: History' } },
              {
                source: 'loc-mongolia-country-study-1989',
                loc: { section: 'The Yuan Dynasty', para: '6' }
              }
            ]
          }
        ]
      },
      cites: [
        { source: 'britannica-1911-china', loc: { section: 'CHINA: History' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/%E5%85%83%E9%A0%86%E5%B8%9D%E5%A6%A5%E6%AD%A1%E5%B8%96%E6%9C%A8%E5%85%92_Emperor_Shun_of_Yuan_Toghon_Tem%C3%BCr.png/1280px-%E5%85%83%E9%A0%86%E5%B8%9D%E5%A6%A5%E6%AD%A1%E5%B8%96%E6%9C%A8%E5%85%92_Emperor_Shun_of_Yuan_Toghon_Tem%C3%BCr.png',
    page: 'https://commons.wikimedia.org/wiki/File:%E5%85%83%E9%A0%86%E5%B8%9D%E5%A6%A5%E6%AD%A1%E5%B8%96%E6%9C%A8%E5%85%92_Emperor_Shun_of_Yuan_Toghon_Tem%C3%BCr.png',
    credit: { institution: 'The Palace Museum, Beijing' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Deserted by his followers, he sought refuge in Ying-chang Fu, and there the last of the Yüen dynasty died.',
          lang: 'en',
          cite: { source: 'britannica-1911-china', loc: { section: 'CHINA: History' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/China'
          }
        }
      ]
    }
  ]
})
