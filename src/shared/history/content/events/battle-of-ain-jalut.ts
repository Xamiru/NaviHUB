import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-ain-jalut',
  names: [
    { text: 'Battle of Ain Jalut', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1260-09-03' },
        cites: [
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          }
        ]
      }
    ]
  },
  regions: ['mena'],
  prominence: 1,
  places: [
    {
      ref: 'place:ain-jalut',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    },
    {
      ref: 'place:aleppo',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    },
    {
      ref: 'place:damascus',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:mamluk-sultanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'mongols',
      name: 'Mongols',
      polity: 'polity:ilkhanate',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    },
    {
      key: 'mamluks',
      name: 'Mamluk sultanate',
      polity: 'polity:mamluk-sultanate',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    }
  ],
  participants: [
    {
      name: 'Ket-buqa',
      role: 'commander',
      side: 'mongols',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    },
    {
      name: 'Qoṭoz',
      role: 'commander',
      side: 'mamluks',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    },
    {
      ref: 'person:hulegu',
      role: 'leader',
      side: 'mongols',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } }
      ]
    }
  ],
  related: [
    { ref: 'event:siege-of-baghdad-1258', rel: 'preceded-by' },
    { ref: 'event:berke-hulegu-war', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Taking advantage of the presence of only a relatively small Mongol force in Syria, the Mamluk Sultan Qoṭoz moved into the country from Egypt, defeating Kitbuqa on 3 September 1260 at ʿAyn Jālut in northern Palestine, thereby ending the short period of Mongol rule west of the Euphrates.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'At the end of 1259, Hülegü launched the campaign into northern Syria.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        },
        {
          id: 'q5',
          text: 'Sometime during the spring, Hülegü withdrew from Syria to Azarbaijan.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q6',
          text: 'Remaining in the north, the Il-khan dispatched a tümen (= 10,000 troops) size force to the south under Ket-buqa (Ketbuḡā), his most prominent general.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        },
        {
          id: 'q7',
          text: 'The Mongols took control of Damascus, which had now been abandoned by the Ayyubid al-Nāṣer (soon to be captured by the Mongols and eventually executed at Hülegü’s orders); and they raided Trans-Jordan and Palestine, including Jerusalem.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q8',
          text: 'The remnants of the Mongol army and their officials fled Syria, and the Mamluks occupied an area extending as far as the Euphrates.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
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
            value: { d: '1260-01-18' },
            cites: [
              {
                source: 'iranica-amitai-hulagu-khan',
                loc: { section: 'HULĀGU KHAN', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Aleppo was taken on 2 Ṣafar 658/18 January 1260 after a week-long siege and was subjected to looting and slaughter.',
        lang: 'en',
        cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/hulagu-khan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1260-09-03' },
            cites: [
              {
                source: 'iranica-amitai-hulagu-khan',
                loc: { section: 'HULĀGU KHAN', para: '6' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'In the summer of this year, the Mamluks, under the command of Sultan Qoṭoz, invaded the country and defeated Ket-buqa at ʿAyn Jālut in northern Palestine on 25 Ramażān 658/3 September 1260.',
        lang: 'en',
        cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '6' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/hulagu-khan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1260-12-11' },
            cites: [
              {
                source: 'iranica-amitai-hulagu-khan',
                loc: { section: 'HULĀGU KHAN', para: '7' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Almost immediately, a smaller raiding force, perhaps numbering 6,000 horsemen, was dispatched to northern Syria. On 5 Moḥarram 659/11 December 1260, these Mongols were defeated by a modest Mamluk army near Homs.',
        lang: 'en',
        cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '7' } },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/hulagu-khan'
        }
      }
    }
  ],
  hero: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Ain_Jalud_in_the_PEF_Survey_of_Palestine.png',
    page: 'https://commons.wikimedia.org/wiki/File:Ain_Jalud_in_the_PEF_Survey_of_Palestine.png',
    credit: { institution: 'Palestine Exploration Fund' },
    license: { id: 'public-domain' }
  }
})
