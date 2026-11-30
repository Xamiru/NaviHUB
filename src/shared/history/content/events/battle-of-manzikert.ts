import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'battle-of-manzikert',
  names: [
    { text: 'Battle of Manzikert', lang: 'en', role: 'primary' },
    {
      text: 'Malazgirt',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } }
      ]
    }
  ],
  researched: '2026-11-21',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1071-08-26' },
        cites: [
          { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } }
        ]
      }
    ]
  },
  regions: ['mena', 'iran'],
  prominence: 1,
  places: [
    {
      ref: 'place:manzikert',
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:byzantine-empire',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '5' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'seljuks',
      name: 'Seljuks',
      polity: 'polity:great-seljuk-empire',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '5' }
        }
      ]
    },
    {
      key: 'byzantines',
      name: 'Byzantine Empire',
      polity: 'polity:byzantine-empire',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '5' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:alp-arslan',
      role: 'commander',
      side: 'seljuks',
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } }
      ]
    },
    {
      ref: 'person:romanos-iv-diogenes',
      role: 'leader',
      side: 'byzantines',
      cites: [
        {
          source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
          loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:seljuk-conquest-of-anatolia-and-the-founding-of-rum',
      rel: 'led-to',
      cites: [
        { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'In 1071 Alp Arslan routed the Byzantine army at Manzikert near Lake Van, opening all of Anatolia to conquest by the Turks.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'Each year the gazis cut deeper into Byzantine territory, raiding and taking booty according to their tradition.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q3',
          text: 'There were constant forays across the poorly defended Byzantine frontier, and Anatolia was considered a promising field of action.',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q4',
          text: 'Armenia had been annexed by the Byzantine Empire in 1045, but religious animosity between the Armenians and the Greeks prevented these two Christian peoples from cooperating against the Turks on the frontier.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q5',
          text: 'The way was open for continual Turkish raiding and settlement and the subsequent rise of the Rūm Saljuq sultanate, initially staffed by Iranian scribes and centered on Konya (Iconium).',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q6',
          text: 'It seems clear that Romanus had intended to put a definitive end to the Turkish menace; Alp Arslān’s victory was the more complete because the emperor was deposed (Muslim sources for the battle are collected in A. Sevim’s İslâm Kaynaklarına Göre Malazgirt Savası, Metinler ve Çevirileri, Ankara, 1971; see also Cohen, “Mantzikert” and the Selçuklu tarihi, Alparslan ve Malazgirt bibliyografyası).',
          lang: 'en',
          cite: { source: 'iranica-luther-alp-arslan', loc: { section: 'ALP ARSLĀN', para: '8' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/alp-arslan'
          }
        },
        {
          id: 'q7',
          text: 'When their homeland fell to the Seljuks in the late eleventh century, large numbers of Armenians were dispersed throughout the Byzantine Empire, many of them settling in Constantinople, where in its centuries of decline they became generals and statesmen as well as craftsmen, builders, and traders.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '6' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1068' },
            cites: [
              {
                source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
                loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'In 1068 Alp Arslan invaded the Roman empire.',
        lang: 'en',
        cite: {
          source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
          loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alp_Arslan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1068' },
            cites: [
              {
                source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
                loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'The emperor Romanus Diogenes, assuming the command in person, met the invaders in Cilicia.',
        lang: 'en',
        cite: {
          source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
          loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alp_Arslan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1071-08-26' },
            cites: [
              {
                source: 'iranica-luther-alp-arslan',
                loc: { section: 'ALP ARSLĀN', para: '8' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'At Manzikert, on the Murad Tchai, north of Lake Van, he was met by Alp Arslan; and the sultan having proposed terms of peace, which were scornfully rejected by the emperor, a battle took place in which the Greeks, after a terrible slaughter, were totally routed, a result due mainly to the rapid tactics of the Turkish cavalry.',
        lang: 'en',
        cite: {
          source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
          loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alp_Arslan'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1071' },
            cites: [
              {
                source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
                loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'Romanus was taken prisoner and conducted into the presence of Alp Arslan, who treated him with generosity, and terms of peace having been agreed to, dismissed him, loaded with presents and respectfully attended by a military guard.',
        lang: 'en',
        cite: {
          source: 'britannica-1911-alp-arslan-mahommed-ben-daud',
          loc: { section: 'Alp Arslan, Mahommed ben Da’ud', para: '2' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Alp_Arslan'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/131_Bataille_de_Malazgirt.jpg/1280px-131_Bataille_de_Malazgirt.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:131_Bataille_de_Malazgirt.jpg',
    credit: { institution: 'Bibliothèque nationale de France' },
    license: { id: 'public-domain' }
  }
})
