import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'third-crusade',
  names: [
    { text: 'Third Crusade', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '1189' },
        cites: [
          { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
        ]
      }
    ]
  },
  regions: ['mena', 'europe'],
  prominence: 3,
  places: [
    {
      ref: 'place:acre',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-jerusalem',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
      ]
    },
    {
      ref: 'polity:ayyubid-sultanate',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
      ]
    }
  ],
  participants: [
    {
      name: 'Richard I of England',
      role: 'leader',
      cites: [
        {
          source: 'loc-cyprus-country-study-1991',
          loc: { section: 'THE MEDIEVAL PERIOD', para: '9' }
        }
      ]
    },
    {
      ref: 'person:saladin',
      role: 'leader',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
      ]
    },
    {
      name: 'Frederick Barbarossa',
      role: 'leader',
      cites: [
        {
          source: 'loc-germany-country-study-1995',
          loc: { section: 'The Hohenstaufen Dynasty, 1138-1254', para: '2' }
        }
      ]
    },
    {
      name: 'Philip Augustus',
      role: 'leader',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
      ]
    }
  ],
  related: [
    {
      ref: 'event:battle-of-hattin-and-the-fall-of-jerusalem',
      rel: 'caused-by',
      cites: [
        { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '37' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'After wintering in Sicily, Richard set sail en route to the Holy Land as a leader of the Third Crusade.',
          lang: 'en',
          cite: {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'THE MEDIEVAL PERIOD', para: '9' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/cyprus/5.htm' }
        },
        {
          id: 'q2',
          text: 'We may conceive of the Third Crusade under the figure of a number of converging lines, all seeking to reach a common centre.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'In Germany it was the solemn national diet of Mainz (Easter 1188) which “swore the expedition” to the Holy Land; in France and England the agreement of the two kings decided upon a joint Crusade.',
          lang: 'en',
          cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '37' } },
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
          text: 'When Richard defeated Comnenos, he extracted a huge bounty from the Cypriots. He then appointed officials to administer Cyprus, left a small garrison to enforce his rule, and sailed on to the Holy Land.',
          lang: 'en',
          cite: {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'THE MEDIEVAL PERIOD', para: '10' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/cyprus/5.htm' }
        },
        {
          id: 'q5',
          text: 'A short time later, the Cypriots revolted against their new overlords. Although the revolt was quickly put down, Richard decided that the island was too much of a burden, so he sold it to the Knights Templars, a Frankish military order whose grand master was a member of Richard\'s coterie.',
          lang: 'en',
          cite: {
            source: 'loc-cyprus-country-study-1991',
            loc: { section: 'THE MEDIEVAL PERIOD', para: '10' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/cyprus/5.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1189-05' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Starting from Regensburg in May 1189, the German army marched quietly through Hungary; but difficulties arose, as they had arisen in 1147, as soon as the frontiers of the Eastern empire were reached.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } },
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
            value: { d: '1189' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'The siege of Acre, as arduous and heroic in many of its episodes as the siege of Troy, had been begun in the summer of 1189 by Guy de Lusignan, who, captured by Saladin at the battle of Hattin, and released on parole, had at once broken his word and returned to the attack.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } },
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
            value: { d: '1189-12' },
            cites: [
              { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'War had indeed disturbed the original agreement of Gisors between Philip Augustus and Henry II., but a new agreement was made between Henry’s successor, Richard I., and the French king at Nonancourt (December 1189), by which the two monarchs were to meet at Vezelay next year, and then follow the sea route to the Holy Land together.',
        lang: 'en',
        cite: { source: 'britannica-1911-crusades', loc: { section: 'Crusades', para: '38' } },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Crusades'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Loutherbourg-Richard_Coeur_de_Lion_%C3%A0_la_bataille_de_Saint-Jean_d%27Acre.jpg/1280px-Loutherbourg-Richard_Coeur_de_Lion_%C3%A0_la_bataille_de_Saint-Jean_d%27Acre.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Loutherbourg-Richard_Coeur_de_Lion_%C3%A0_la_bataille_de_Saint-Jean_d%27Acre.jpg',
    credit: { creator: 'Philip James de Loutherbourg' },
    license: { id: 'public-domain' }
  }
})
