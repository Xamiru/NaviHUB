import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'benin-expedition-1897-framing',
  about: ['event:british-punitive-expedition-to-benin-1897', 'event:benin-massacre-of-1897'],
  topic: 'nature',
  framing: {
    id: 'q1',
    text: 'The punitive expedition was launched ostensibly in retaliation for an attack that killed unarmed British trade envoys and their accompanying bearers.',
    lang: 'en',
    cite: {
      source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
      loc: {
        section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
        para: '29'
      }
    },
    provenance: {
      via: 'web',
      at: '2026-10-19',
      url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
    }
  },
  positions: [
    {
      id: 'a-punitive-expedition-after-a-massacre',
      category: 'contemporary',
      holders: [
        { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'A punitive expedition was organized under the command of Admiral Sir Harry Rawson, the success of which was a remarkable example of good organization hastily improvised.',
          lang: 'en',
          cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
          }
        },
        {
          id: 'q3',
          text: 'The town, which was found to be reeking of human sacrifices, was partly burned, and on the 22nd the expedition started on its return.',
          lang: 'en',
          cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
          }
        }
      ]
    },
    {
      id: 'king-and-chiefs-responsible',
      category: 'contemporary',
      holders: [
        { kind: 'media', name: 'Encyclopædia Britannica, 11th edition (1911)' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'The king and chiefs responsible for the massacre were placed on their trial by Sir Ralph Moor, high commissioner for Southern Nigeria; the king was deposed and deported to Calabar, and the chiefs, six in all, were executed.',
          lang: 'en',
          cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
          }
        }
      ]
    },
    {
      id: 'oba-not-directly-involved',
      category: 'scholarly',
      holders: [
        { kind: 'organization', name: 'The Art Institute of Chicago' }
      ],
      statements: [
        {
          id: 'q5',
          text: 'On January 12, the British delegation was ambushed by an Edo force that by all accounts acted without the oba’s knowledge.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        }
      ]
    },
    {
      id: 'hicks-ultraviolence',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Dan Hicks' }
      ],
      statements: [
        {
          id: 'q6',
          text: 'The central argument of The Brutish Museums is that the scale of violence that characterized the British conquest of Benin in 1897, and British imperialism generally, has hitherto been grossly underestimated.',
          lang: 'en',
          cite: {
            source: 'lunden-2024-distorting-history-in-the-restitution-debate',
            loc: {
              section: 'Distorting history in the restitution debate. Dan Hicks’s The Brutish Museums and fact and fiction in Benin historiography',
              para: '87'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/international-journal-of-cultural-property/article/distorting-history-in-the-restitution-debate-dan-hickss-the-brutish-museums-and-fact-and-fiction-in-benin-historiography/A4FB2790941499DCA15795835A8737DA'
          }
        },
        {
          id: 'q7',
          text: 'Scholars like Dan Hicks categorize this 1897 Benin attack as foreshadowing the ferocity of the twentieth-century world wars.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '64'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
          }
        }
      ],
      reception: [
        {
          id: 'q8',
          text: 'The investigation shows that this is not the case.',
          lang: 'en',
          cite: {
            source: 'lunden-2024-distorting-history-in-the-restitution-debate',
            loc: {
              section: 'Distorting history in the restitution debate. Dan Hicks’s The Brutish Museums and fact and fiction in Benin historiography',
              para: '65'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/international-journal-of-cultural-property/article/distorting-history-in-the-restitution-debate-dan-hickss-the-brutish-museums-and-fact-and-fiction-in-benin-historiography/A4FB2790941499DCA15795835A8737DA'
          }
        }
      ]
    },
    {
      id: 'conquest-and-looting',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'L. Amede Obiora' }
      ],
      statements: [
        {
          id: 'q9',
          text: 'After the attack, the looted art pieces were trophied, displayed, and promptly memorialized in the Antiquities from the Kingdom of Benin and other Parts of West Africa in the British Museum, printed by the Order of the Trustees for sale.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '65'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
          }
        },
        {
          id: 'q10',
          text: 'The existence of artworks that were looted was barely mentioned in the copious operational details of the military campaign.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '66'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
          }
        }
      ]
    },
    {
      id: 'plunder-of-benin',
      category: 'official',
      holders: [
        { kind: 'organization', name: 'Oba of Benin and the Benin Traditional Council' }
      ],
      statements: [
        {
          id: 'q11',
          text: 'We are indeed very pleased and commend Jesus College for taking this lead in making restitution for the plunder that occurred in Benin in 1897.',
          lang: 'en',
          cite: {
            source: 'jesus-college-2021-10-15-benin-bronze-october-return-date-agreed',
            loc: { section: 'Benin Bronze October return date agreed', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.jesus.cam.ac.uk/articles/benin-bronze-october-return-date-agreed'
          }
        }
      ],
      reception: [
        {
          id: 'q12',
          text: 'Since at least 1954, looting inalienable cultural property has been recognized in international law as a war crime and a crime against humanity.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '65'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
          }
        }
      ]
    }
  ],
  researched: '2026-10-19'
})
