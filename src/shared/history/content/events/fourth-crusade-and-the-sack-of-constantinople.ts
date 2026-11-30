import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'fourth-crusade-and-the-sack-of-constantinople',
  names: [
    { text: 'Fourth Crusade and the Sack of Constantinople', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1202' },
        cites: [
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '39' } }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1204' },
        cites: [
          {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '12' }
          },
          {
            source: 'britannica-1911-constantinople',
            loc: { section: 'Constantinople', para: '13' }
          }
        ]
      }
    ]
  },
  regions: ['europe', 'mena'],
  prominence: 1,
  places: [
    {
      ref: 'place:istanbul',
      cites: [
        {
          source: 'britannica-1911-constantinople',
          loc: { section: 'Constantinople', para: '13' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:byzantine-empire',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '12' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'Baldwin of Flanders',
      role: 'leader',
      cites: [
        {
          source: 'loc-turkey-country-study-1995',
          loc: { section: 'Turkish Origins', para: '12' }
        }
      ]
    },
    {
      name: 'Boniface of Montferrat',
      role: 'leader',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } }
      ]
    },
    {
      name: 'Innocent III',
      role: 'leader',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:third-crusade',
      rel: 'preceded-by',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '39' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Although a Turkish revival in the 1140s nullified many of the Christian gains, greater damage was done to Byzantine security by dynastic strife in Constantinople in which the largely French contingents of the Fourth Crusade and their Venetian allies intervened. In 1204 these crusaders installed Count Baldwin of Flanders in the Byzantine capital as emperor of the so-called Latin Empire of Constantinople, dismembering the old realm into tributary states where West European feudal institutions were transplanted intact.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '12' }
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
          text: 'The history of the Fourth Crusade is a history of the predominance of the lay motive, of the attempt of the papacy to escape from that predominance, and to establish its old direction of the Crusade, and of the complete failure of its attempt.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '39' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
          }
        },
        {
          id: 'q3',
          text: 'Throughout the course of his crowded and magnificent pontificate, Innocent III. made the Crusade his ultimate object, and attempted to bring it back to its old religious basis and under its old papal direction.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'Independent Greek kingdoms were established at Nicaea and Trebizond (present-day Trabzon) and in Epirus from remnant Byzantine provinces.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '12' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/turkey/5.htm' }
        },
        {
          id: 'q5',
          text: 'In 1261 Michael Palaeologus of Nicaea drove the Latins from Constantinople and restored the Byzantine Empire, but as an essentially Balkan state reduced in size to Thrace and northwestern Anatolia.',
          lang: 'en',
          cite: {
            source: 'loc-turkey-country-study-1995',
            loc: { section: 'Turkish Origins', para: '12' }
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
            value: { d: '1201' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Accordingly, early in 1201, envoys from each of the three chiefs of the Fourth Crusade (among whom was Villehardouin, the historian of the Crusade) came to Venice to negotiate for a passage to Egypt. An agreement was made between the doge and the envoys, by which transport and active help were to be given by Venice in return for 85,000 marks and the cession of half of the conquests made by the crusaders.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1202-11' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'In November 1202 Zara was taken; and at Zara the fatal decision was made.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1204-04' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'Continual friction developed at last into the open fire of war; and in March 1204 the crusaders resolved to storm Constantinople, and to divide among themselves the Eastern empire. In April Constantinople was captured; in May Baldwin of Flanders became the first Latin emperor of Constantinople.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '40' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Eug%C3%A8ne_Delacroix_-_Prise_de_Constantinople_par_les_crois%C3%A9s_%2812_avril_1204%29.jpg/1280px-Eug%C3%A8ne_Delacroix_-_Prise_de_Constantinople_par_les_crois%C3%A9s_%2812_avril_1204%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Eug%C3%A8ne_Delacroix_-_Prise_de_Constantinople_par_les_crois%C3%A9s_(12_avril_1204).jpg',
    credit: { institution: 'Musée du Louvre', creator: 'Eugène Delacroix' },
    license: { id: 'public-domain' }
  }
})
