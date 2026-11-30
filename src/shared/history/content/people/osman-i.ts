import { definePerson } from '../../schema'

export default definePerson({
  id: 'osman-i',
  names: [
    { text: 'Osman I', lang: 'en', role: 'primary' },
    {
      text: 'Osman Gazi',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'loc-name-authority-osman-i', loc: { section: 'MARC fields 046 and 100' } }
      ]
    },
    { text: 'عثمان', lang: 'ota', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1258' },
        cites: [
          { source: 'loc-name-authority-osman-i', loc: { section: 'MARC fields 046 and 100' } }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1326' },
        cites: [
          { source: 'loc-name-authority-osman-i', loc: { section: 'MARC fields 046 and 100' } }
        ]
      }
    ]
  },
  regions: ['mena'],
  roles: ['monarch'],
  offices: [
    {
      title: 'Leader of the Ottomans',
      polity: 'polity:ottoman-empire',
      start: {
        alts: [
          {
            value: { d: '1284', approx: true },
            cites: [
              {
                source: 'loc-turkey-country-study-1995',
                loc: { section: 'The Ottoman Empire', para: '1' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1324', approx: true },
            cites: [
              {
                source: 'loc-turkey-country-study-1995',
                loc: { section: 'The Ottoman Empire', para: '1' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '1' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Osman_I_by_John_Young.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Osman_I_by_John_Young.jpg',
    credit: { creator: 'John Young' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Osman I\'s small amirate attracted gazis from other amirates, who required plunder from new conquests to maintain their way of life. Such growth gave the Ottoman state a military stature that was out of proportion to its size.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'The Ottoman Empire', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'Acquiring the title of sultan, Osman I organized a politically centralized administration that subordinated the activities of the gazis to its needs and facilitated rapid territorial expansion.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'The Ottoman Empire', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
        }
      ]
    }
  ]
})
