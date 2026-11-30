import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'siege-of-baghdad-1258',
  names: [
    { text: 'Siege of Baghdad', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-20',
  type: 'battle',
  start: {
    alts: [
      {
        value: { d: '1258' },
        cites: [
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } },
          {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1258-02-13' },
        cites: [
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } }
        ]
      }
    ]
  },
  regions: ['mena', 'iran'],
  prominence: 1,
  places: [
    {
      ref: 'place:baghdad',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:abbasid-caliphate',
      cites: [
        {
          source: 'iranica-amitai-il-khanids-i-dynastic-history',
          loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '5' }
        }
      ]
    },
    {
      ref: 'polity:mongol-empire',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } }
      ]
    }
  ],
  sides: [
    {
      key: 'mongols',
      name: 'Mongols',
      polity: 'polity:mongol-empire',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } }
      ]
    },
    {
      key: 'abbasids',
      name: 'Abbasid caliphate',
      polity: 'polity:abbasid-caliphate',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:hulegu',
      role: 'commander',
      side: 'mongols',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } }
      ]
    },
    {
      ref: 'person:al-mustasim',
      role: 'leader',
      side: 'abbasids',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } }
      ]
    },
    {
      ref: 'person:nasir-al-din-tusi',
      role: 'negotiator',
      side: 'mongols',
      cites: [
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '11' }
        }
      ]
    },
    {
      ref: 'person:ata-malik-juvayni',
      role: 'participant',
      side: 'mongols',
      cites: [
        {
          source: 'iranica-lane-jovayni-ala-al-din',
          loc: { section: 'JOVAYNI, ʿALĀʾ-AL-DIN', para: '6' }
        }
      ]
    },
    {
      ref: 'person:bayju',
      role: 'commander',
      side: 'mongols',
      cites: [
        { source: 'iranica-jackson-bayju', loc: { section: 'BĀYJŪ', para: '4' } }
      ]
    }
  ],
  figures: [
    {
      key: 'deaths',
      value: {
        alts: [
          {
            value: { min: 800000 },
            cites: [
              {
                source: 'iranica-jackson-mongols-i-the-people',
                loc: { section: 'MONGOLS i. The people', para: '11' }
              }
            ],
            heldBy: [
              { kind: 'scholar', name: 'The author of the Tāriḵ-e gozida' }
            ]
          },
          {
            value: { min: 2000000 },
            cites: [
              {
                source: 'iranica-jackson-mongols-i-the-people',
                loc: { section: 'MONGOLS i. The people', para: '11' }
              }
            ],
            heldBy: [
              { kind: 'participant', name: 'Hülegü' }
            ]
          }
        ]
      }
    }
  ],
  related: [
    { ref: 'event:fall-of-alamut', rel: 'preceded-by' },
    { ref: 'event:battle-of-ain-jalut', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'After some desultory negotiations, Hülegü marched his army to Baghdad in early 1258, which surrendered after some spirited fighting by its army and populace.',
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
          id: 'q2',
          text: 'At the end of 1257, Hülegü directed his generals to converge on Baghdad.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        },
        {
          id: 'q3',
          text: 'Although some kind of expression of submission had been previously made by al-Mostaʿṣem, the ʿAbbasid caliph, he did not present himself in response to this summons, a decision he was later to rue.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '3' } },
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
          id: 'q4',
          text: 'During the final stages of the siege of Baghdad, Ṭusi was entrusted with delivering personal messages to the caliph and, stationed at the Halba Gate, with receiving and checking those that would surrender.',
          lang: 'en',
          cite: {
            source: 'iranica-lane-tusi-nasir-al-din-biography',
            loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
          }
        }
      ]
    },
    {
      kind: 'casualties',
      quotes: [
        {
          id: 'q5',
          text: 'Hulāgu’s invasion was apparently less destructive, although one author gives the number killed in Baghdad as 800,000 (Tāriḵ-e gozida, ed. Navāʾi, p. 589) and Hulāgu himself, in a letter to the French king which probably aimed to give an inflated impression of his own power, set the figure at 2,000,000',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'Among the notable Persians whose houses were exempted from pillage and became places of refuge was Faḵr-al-Din, known as Ebn al-Dāmḡāni, the ṣāḥeb-diwān',
          lang: 'en',
          cite: {
            source: 'iranica-iraq-ii-iii-mongols-to-safavids',
            loc: { section: 'IRAQ ii – iii. FROM THE MONGOLS TO THE SAFAVIDS', para: '8' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/iraq-iii-mongols-to-safavids/'
          }
        },
        {
          id: 'q7',
          text: 'In 1258/59, Hülegu appointed as deputy-governor of Mesopotamia and Khuzestan his own secretary, the learned historian and shrewd politician ʿAlāʾ-al-Din ʿAṭā-Malek Jovayni.',
          lang: 'en',
          cite: {
            source: 'iranica-iraq-ii-iii-mongols-to-safavids',
            loc: { section: 'IRAQ ii – iii. FROM THE MONGOLS TO THE SAFAVIDS', para: '9' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/iraq-iii-mongols-to-safavids/'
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
            value: { d: '1258' },
            cites: [
              {
                source: 'iranica-amitai-hulagu-khan',
                loc: { section: 'HULĀGU KHAN', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'Early in 1258 the attack on the city commenced.',
        lang: 'en',
        cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } },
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
            value: { d: '1258-02-13' },
            cites: [
              {
                source: 'iranica-amitai-hulagu-khan',
                loc: { section: 'HULĀGU KHAN', para: '4' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'The city was taken on 13 February 1258 and subjected to a week of looting and massacre.',
        lang: 'en',
        cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '4' } },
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
            value: { d: '1258-02-20' },
            cites: [
              {
                source: 'iranica-lane-tusi-nasir-al-din-biography',
                loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Ṭusi witnessed first hand the events surrounding the siege of Baghdad and the death of the Caliph al-Mostaʿṣem on 14 Ṣafar 656/20 February 1258',
        lang: 'en',
        cite: {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '10' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-20',
          url: 'https://www.iranicaonline.org/articles/tusi-nasir-al-din-bio'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Bagdad1258.jpg/1280px-Bagdad1258.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Bagdad1258.jpg',
    credit: { institution: 'Bibliothèque nationale de France', creator: 'Sayf al-Vâhidî et al.' },
    license: { id: 'public-domain' }
  }
})
