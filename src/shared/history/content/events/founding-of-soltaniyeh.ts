import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'founding-of-soltaniyeh',
  names: [
    { text: 'Founding of Soltaniyeh', lang: 'en', role: 'primary' },
    {
      text: 'Solṭāniya',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    }
  ],
  researched: '2026-11-20',
  type: 'founding',
  start: {
    alts: [
      {
        value: { d: '1304', approx: true, notAfter: '1316' },
        cites: [
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
          },
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  prominence: 3,
  places: [
    {
      ref: 'place:soltaniyeh',
      cites: [
        {
          source: 'iranica-blair-il-khanids-ii-architecture',
          loc: { section: 'IL-KHANIDS ii. Architecture', para: '12' }
        }
      ]
    },
    {
      ref: 'place:qazvin',
      cites: [
        {
          source: 'iranica-blair-il-khanids-ii-architecture',
          loc: { section: 'IL-KHANIDS ii. Architecture', para: '12' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ilkhanate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:oljeitu',
      role: 'leader',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    },
    {
      ref: 'person:arghun-khan',
      role: 'organizer',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:oljeitus-conversion-to-shiism', rel: 'related' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Early in his reign, Öljeytü dedicated the city of Solṭāniya in Azarbaijan, a project that had been initiated by Arḡun.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '17' }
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
          id: 'q2',
          text: 'The greatest architectural projects from the period are tomb complexes.',
          lang: 'en',
          cite: {
            source: 'iranica-blair-il-khanids-ii-architecture',
            loc: { section: 'IL-KHANIDS ii. Architecture', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-ii-architecture'
          }
        },
        {
          id: 'q3',
          text: 'The first Il-Khanids, like their Mongol forebears, concealed their grave sites; but Muslim rulers beginning with Ḡāzān followed local Islamic practices in building monumental domed tombs, which were typically incorporated into sizeable pious foundations with public services such as mosques, madrasas, hospices for Sufis, hospitals, residences, and the like.',
          lang: 'en',
          cite: {
            source: 'iranica-blair-il-khanids-ii-architecture',
            loc: { section: 'IL-KHANIDS ii. Architecture', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-ii-architecture'
          }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q4',
          text: 'The best surviving example is the one built by Sultan Oljāytu/Öljeytü at his new capital of Solṭāniya, 120 kilometers northwest of Qazvin on the road to Tabriz',
          lang: 'en',
          cite: {
            source: 'iranica-blair-il-khanids-ii-architecture',
            loc: { section: 'IL-KHANIDS ii. Architecture', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-ii-architecture'
          }
        },
        {
          id: 'q5',
          text: 'The tomb itself is an enormous octagon, measuring some 38 meters in diameter and oriented almost cardinally, with a rectangular hall (15 x 20 m) appended on the south.',
          lang: 'en',
          cite: {
            source: 'iranica-blair-il-khanids-ii-architecture',
            loc: { section: 'IL-KHANIDS ii. Architecture', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-ii-architecture'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'The Italians maintained colonies in Azarbaijan: not the least in Solṭāniya, where eventually a bishopric was established.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '24' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Oljeitu_Mausoleum_%28Gonbad-e_Soltaniyeh%29%2C_Soltaniyeh_%285110139183%29.jpg/1280px-Oljeitu_Mausoleum_%28Gonbad-e_Soltaniyeh%29%2C_Soltaniyeh_%285110139183%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Oljeitu_Mausoleum_(Gonbad-e_Soltaniyeh),_Soltaniyeh_(5110139183).jpg',
    credit: { creator: 'Fulvio Spada' },
    license: { id: 'cc-by-sa', version: '2.0', url: 'https://creativecommons.org/licenses/by-sa/2.0' }
  }
})
