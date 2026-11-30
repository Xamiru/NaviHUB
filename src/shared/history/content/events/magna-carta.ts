import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'magna-carta',
  names: [
    { text: 'Magna Carta', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'law',
  start: {
    alts: [
      {
        value: { d: '1215-06-15' },
        cites: [
          {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 6: Magna Carta, 1215' }
          }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1225' },
        cites: [
          {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 12: Magna Carta, 1225' }
          }
        ]
      }
    ]
  },
  regions: ['europe'],
  prominence: 1,
  places: [
    {
      ref: 'place:runnymede',
      cites: [
        {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 6: Magna Carta, 1215' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-england',
      cites: [
        {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 6: Magna Carta, 1215' }
        }
      ]
    }
  ],
  sides: [
    {
      key: 'crown',
      name: 'King John',
      polity: 'polity:kingdom-of-england',
      cites: [
        {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 6: Magna Carta, 1215' }
        }
      ]
    },
    {
      key: 'barons',
      name: 'The rebel barons',
      cites: [
        {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 6: Magna Carta, 1215' }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'King John',
      role: 'signatory',
      side: 'crown',
      cites: [
        {
          source: 'loc-exhibition-magna-carta-muse-and-mentor',
          loc: { section: 'Magna Carta: Muse and Mentor' }
        }
      ]
    },
    {
      name: 'Henry III',
      role: 'head-of-state',
      cites: [
        {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 12: Magna Carta, 1225' }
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
          text: 'While in its time Magna Carta secured only the rights of a privileged class of the king’s subjects, this exhibition traces the story of how this medieval charter, through centuries of interpretation and controversy, became an enduring symbol of liberty and the rule of law.',
          lang: 'en',
          cite: {
            source: 'loc-exhibition-magna-carta-muse-and-mentor',
            loc: { section: 'Magna Carta: Muse and Mentor' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.loc.gov/exhibits/magna-carta-muse-and-mentor/'
          }
        },
        {
          id: 'q2',
          text: 'This exhibition commemorates the 800th anniversary of the creation of Magna Carta, the charter of liberties that England’s King John granted to his barons in 1215 in order to halt their rebellion and restore their allegiance to his throne.',
          lang: 'en',
          cite: {
            source: 'loc-exhibition-magna-carta-muse-and-mentor',
            loc: { section: 'Magna Carta: Muse and Mentor' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.loc.gov/exhibits/magna-carta-muse-and-mentor/'
          }
        },
        {
          id: 'q3',
          text: 'The king and the rebel barons negotiated a peace settlement in June 1215.',
          lang: 'en',
          cite: {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 6: Magna Carta, 1215' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q4',
          text: 'During the reign of Richard I, £100 was recognised as a reasonable ‘relief’ (inheritance tax) to be paid by a baron upon his father’s death.',
          lang: 'en',
          cite: {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 1: Bribe for inheritance tax, 1198' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
          }
        },
        {
          id: 'q5',
          text: 'In 1214 William FitzAlan, one of King John’s barons, paid a huge inheritance tax of 10,000 marks for his father’s barony.',
          lang: 'en',
          cite: {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 2: Inheritance tax, 1214' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q6',
          text: 'In 1217, all of the rules that were contained in the 1215 version of Magna Carta and related to the forest were put into a separate charter – the Charter of the Forest.',
          lang: 'en',
          cite: {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 13: Charter of the Forest,1225' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
          }
        },
        {
          id: 'q7',
          text: 'This 1225 version became the definitive version of Magna Carta, and it was issued by Henry III in his own name.',
          lang: 'en',
          cite: {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 12: Magna Carta, 1225' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
          }
        }
      ]
    },
    {
      kind: 'in-their-words',
      quotes: [
        {
          id: 'q8',
          text: '(1) FIRST, THAT WE HAVE GRANTED TO GOD, and by this present charter have confirmed for us and our heirs in perpetuity, that the English Church shall be free, and shall have its rights undiminished, and its liberties unimpaired.',
          lang: 'en',
          cite: {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 6: Magna Carta, 1215' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
          }
        },
        {
          id: 'q9',
          text: '(63) IT IS ACCORDINGLY OUR WISH AND COMMAND that the English Church shall be free, and that men in our kingdom shall have and keep all these liberties, rights, and concessions, well and peaceably in their fullness and entirety for them and their heirs, of us and our heirs, in all things and all places for ever.',
          lang: 'en',
          cite: {
            source: 'tna-education-magna-carta-1214-1225',
            loc: { section: 'Source 6: Magna Carta, 1215' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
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
            value: { d: '1215-06-15' },
            cites: [
              {
                source: 'tna-education-magna-carta-1214-1225',
                loc: { section: 'Source 6: Magna Carta, 1215' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'The king agreed to accept the terms of Magna Carta, which is dated 15 June 1215.',
        lang: 'en',
        cite: {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 6: Magna Carta, 1215' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1215-09-13' },
            cites: [
              {
                source: 'tna-education-magna-carta-1214-1225',
                loc: { section: 'Source 9: John appeals to the Pope, 1215' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'By September, King John was no longer prepared to tolerate the restraints placed upon his kingship by Magna Carta, and on 13 September 1215 he sent this letter seeking a declaration of support from Pope Innocent III.',
        lang: 'en',
        cite: {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 9: John appeals to the Pope, 1215' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1217-06-23' },
            cites: [
              {
                source: 'tna-education-magna-carta-1214-1225',
                loc: { section: 'Source 10: Proclamation of Magna Carta, 1217' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'With the civil war coming to an end, the government of the young Henry III ordered the sheriffs of each county to publicly read Magna Carta in the county court. This order was designed to encourage rebel barons to defect and reaffirm their allegiance to the king. Dated 23 June 1217.',
        lang: 'en',
        cite: {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 10: Proclamation of Magna Carta, 1217' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1225' },
            cites: [
              {
                source: 'tna-education-magna-carta-1214-1225',
                loc: { section: 'Source 12: Magna Carta, 1225' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q13',
        text: 'After the death of King John, some of the young Henry’s supporters had issued Magna Carta in the king’s name (in 1216 and 1217), but now King Henry III was old enough to make a personal commitment to rule in accordance with the rules set out in Magna Carta.',
        lang: 'en',
        cite: {
          source: 'tna-education-magna-carta-1214-1225',
          loc: { section: 'Source 12: Magna Carta, 1225' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.nationalarchives.gov.uk/education/resources/magna-carta/'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Magna_Carta_%28British_Library_Cotton_MS_Augustus_II.106%29.jpg/1280px-Magna_Carta_%28British_Library_Cotton_MS_Augustus_II.106%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Magna_Carta_(British_Library_Cotton_MS_Augustus_II.106).jpg',
    credit: { institution: 'British Library' },
    license: { id: 'public-domain' }
  }
})
