import { definePerson } from '../../schema'

export default definePerson({
  id: 'atsiz',
  names: [
    { text: 'Atsiz', lang: 'en', role: 'primary' },
    {
      text: 'Atsïz Ḡarčaʾi',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-vasary-qara-ketay', loc: { section: 'QARĀ ḴEṬĀY', para: '10' } }
      ]
    },
    { text: 'اتسز خوارزمشاه', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  born: {
    alts: [
      {
        value: { d: '1097' },
        cites: [
          { source: 'loc-name-authority-atsiz', loc: { section: 'MARC fields 046 and 100' } }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1156' },
        cites: [
          { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '1' } },
          { source: 'loc-name-authority-atsiz', loc: { section: 'MARC fields 046 and 100' } }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'iran'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Khwarazmshah',
      polity: 'polity:khwarazmian-empire',
      start: {
        alts: [
          {
            value: { d: '1127' },
            cites: [
              {
                source: 'iranica-tor-sanjar',
                loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
              }
            ]
          },
          {
            value: { d: '1128' },
            cites: [
              {
                source: 'iranica-meneghini-correale-saljuqs-v-literature',
                loc: { section: 'SALJUQS v. Literature', para: '12' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1156' },
            cites: [
              {
                source: 'iranica-bosworth-il-arslan',
                loc: { section: 'IL-ARSLĀN', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-tor-sanjar',
          loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
        },
        {
          source: 'iranica-meneghini-correale-saljuqs-v-literature',
          loc: { section: 'SALJUQS v. Literature', para: '12' }
        },
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '1' } }
      ]
    }
  ],
  family: [
    {
      person: 'person:il-arslan',
      rel: 'child',
      cites: [
        { source: 'iranica-bosworth-il-arslan', loc: { section: 'IL-ARSLĀN', para: '1' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Coin_of_the_Khwarazmshah_Atsiz%2C_citing_his_suzerain_Ahmad_Sanjar.jpg/1280px-Coin_of_the_Khwarazmshah_Atsiz%2C_citing_his_suzerain_Ahmad_Sanjar.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Coin_of_the_Khwarazmshah_Atsiz,_citing_his_suzerain_Ahmad_Sanjar.jpg',
    credit: { institution: 'American Numismatic Society' },
    license: { id: 'cc0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'For the first ten years of his reign, Atsız was to all appearances a dutiful vassal of Sanjar who accompanied his liege lord on campaigns to Samarqand, western Iran, and Gazni.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Immediately after Sanjar’s defeat, the Khwarazmshah Atsız attacked Khorasan, but fled at the rumour of Sanjar’s approach.',
          lang: 'en',
          cite: {
            source: 'iranica-tor-sanjar',
            loc: { section: 'SANJAR, Aḥmad b. Malekšāh', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/sanjar'
          }
        }
      ]
    }
  ]
})
