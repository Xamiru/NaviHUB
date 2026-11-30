import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'black-death',
  names: [
    { text: 'Black Death', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'epidemic',
  start: {
    alts: [
      {
        value: { d: '1347' },
        cites: [
          {
            source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
            loc: {
              section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
            }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1353' },
        cites: [
          {
            source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
            loc: {
              section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
            }
          }
        ]
      }
    ]
  },
  regions: ['europe', 'mena', 'east-asia'],
  prominence: 1,
  places: [
    {
      ref: 'place:genoa',
      cites: [
        { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '4' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-england',
      cites: [
        {
          source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
          loc: {
            section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
          }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:black-death-aftermath',
      rel: 'led-to',
      cites: [
        {
          source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
          loc: {
            section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
          }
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
          text: 'The Black Death, the first several years of the second pandemic of Yersinia pestis (bubonic plague), is the best-documented and studied pre-modern epidemic in world history.',
          lang: 'en',
          cite: {
            source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
            loc: {
              section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12480250/'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q2',
          text: 'During the Black Death, Y. pestis swept through Asia, Africa, and Europe in 1347-53, killing millions.',
          lang: 'en',
          cite: {
            source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
            loc: {
              section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12480250/'
          }
        },
        {
          id: 'q3',
          text: 'It appears to have passed by way of Armenia into Asia Minor and thence to Egypt and northern Africa.',
          lang: 'en',
          cite: { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Plague'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'Some effects are clearly documented historically and archaeologically, particularly in England.',
          lang: 'en',
          cite: {
            source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
            loc: {
              section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12480250/'
          }
        },
        {
          id: 'q5',
          text: 'The country stagnated demographically, only regaining its former population level 2–3 centuries later',
          lang: 'en',
          cite: {
            source: 'robb-et-al-2025-more-continuity-than-change-black-death-cambridge',
            loc: {
              section: 'More continuity than change following the Black Death epidemic in medieval Cambridge'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12480250/'
          }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1348' },
            cites: [
              { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '4' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Nearly the whole of Europe was gradually overrun by the pestilence. It reached Sicily in 1346, Constantinople, Greece and parts of Italy early in 1347, and towards the end of that year Marseilles. In 1348 it attacked Spain, northern Italy and Rome, eastern Germany, many parts of France including Paris, and England; from England it is said to have been conveyed to the Scandinavian countries.',
        lang: 'en',
        cite: { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '4' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Plague'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1352' },
            cites: [
              { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '4' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'In 1352 Oxford lost two-thirds of her academical population.',
        lang: 'en',
        cite: { source: 'britannica-1911-plague', loc: { section: 'Plague', para: '4' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Plague'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/1346-1353_spread_of_the_Black_Death_in_Europe_map.svg/1280px-1346-1353_spread_of_the_Black_Death_in_Europe_map.svg.png',
    page: 'https://commons.wikimedia.org/wiki/File:1346-1353_spread_of_the_Black_Death_in_Europe_map.svg',
    credit: { creator: 'Flappiefh' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
