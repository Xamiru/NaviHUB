import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'rise-of-the-ottomans',
  names: [
    { text: 'Rise of the Ottomans', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'founding',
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
        value: { d: '1389' },
        cites: [
          {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'The Ottoman Empire', para: '2' }
          }
        ]
      }
    ]
  },
  regions: ['mena', 'europe'],
  prominence: 1,
  places: [
    {
      ref: 'place:bursa',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '1' }
        },
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '2' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ottoman-empire',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:byzantine-empire',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '1' }
        }
      ]
    },
    {
      ref: 'polity:sultanate-of-rum',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '1' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:osman-i',
      role: 'leader',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '1' }
        }
      ]
    },
    {
      name: 'Orhan',
      role: 'commander',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '2' }
        }
      ]
    },
    {
      name: 'Murad I',
      role: 'commander',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '2' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:rise-of-timur',
      rel: 'followed-by',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '3' }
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
          text: 'Leadership subsequently passed to Ertugrul\'s son, Osman I (r. ca. 1284-1324), founder of the Osmanli Dynasty--better known in the West as the Ottomans.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'The Ottoman Empire', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Documentation of the early history of the Ottomans is scarce.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'The Ottoman Empire', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
        },
        {
          id: 'q3',
          text: 'According to semilegendary accounts, Ertugrul, khan of the Kayi tribe of the Oguz Turks, took service with the sultan of Rum at the head of a gazi force numbering "400 tents."',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'The Ottoman Empire', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'Murad I (r. 1360-89) annexed most of Thrace (called Rumelia, or "Roman land," by the Turks), encircling Constantinople, and moved the seat of Ottoman government to Adrianople (Edirne) in Europe.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'The Ottoman Empire', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1354' },
            cites: [
              {
                source: 'loc-turkey-country-study-1995',
                loc: { section: 'The Ottoman Empire', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'Bursa fell in the final year of his reign. His successor, Orhan (r. 1324-60), crossed the Dardanelles in force and established a permanent European base at Gallipoli in 1354.',
        lang: 'en',
        cite: {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '2' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1389' },
            cites: [
              {
                source: 'loc-turkey-country-study-1995',
                loc: { section: 'The Ottoman Empire', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'In 1389 the Ottoman gazis defeated the Serbs at the Battle of Kosovo, although at the cost of Murad\'s life.',
        lang: 'en',
        cite: {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'The Ottoman Empire', para: '2' }
        },
        provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/turkey/6.htm' }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Bursa_Osman_Gazi_T%C3%BCrbesi_2014_0051.jpg/1280px-Bursa_Osman_Gazi_T%C3%BCrbesi_2014_0051.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Bursa_Osman_Gazi_T%C3%BCrbesi_2014_0051.jpg',
    credit: { creator: 'Dosseman' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
