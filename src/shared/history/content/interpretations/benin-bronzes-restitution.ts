import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'benin-bronzes-restitution',
  about: ['event:return-of-the-benin-bronzes'],
  topic: 'legitimacy',
  framing: {
    id: 'q1',
    text: 'The Nigerian government, the Edo State Government, and the Oba Ewuare II, traditional ruler of Benin City, each say that they have the ultimate decision about where returned artifacts will be housed – and who will control them.',
    lang: 'en',
    cite: {
      source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
      loc: {
        section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
        para: '5'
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
      id: 'return-by-british-institutions',
      category: 'contemporary',
      holders: [
        { kind: 'organization', name: 'University of Aberdeen' },
        { kind: 'organization', name: 'Jesus College, Cambridge' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'I welcome the decision of the University of Aberdeen Court to support the return of the Benin bronze.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '25' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
          }
        },
        {
          id: 'q3',
          text: 'It would not have been right to have retained an item of such great cultural importance that was acquired in such reprehensible circumstances.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '26' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
          }
        },
        {
          id: 'q4',
          text: 'This is the right thing to do out of respect for the unique heritage value and history of this artefact.',
          lang: 'en',
          cite: {
            source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
            loc: { section: 'Jesus College returns Benin Bronze in world first', para: '10' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.jesus.cam.ac.uk/articles/jesus-college-returns-benin-bronze-world-first'
          }
        },
        {
          id: 'q5',
          text: 'Over the last 40 years the Benin Bronzes have become important symbols of injustice.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-10-27-ceremony-to-complete-return-of-benin-bronze',
            loc: { section: 'Ceremony to complete the return of Benin Bronze', para: '25' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://www.abdn.ac.uk/news/15479/' }
        }
      ],
      reception: [
        {
          id: 'q6',
          text: 'Burgeoning discontent about the enduring harm of colonialism and racial inequities is compelling various entities to return property stolen during past aggressions.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '61'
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
      id: 'retention-and-access',
      category: 'scholarly',
      holders: [
        {
          kind: 'media',
          name: 'David Frum (The Atlantic), as reported by Cultural Property News'
        }
      ],
      statements: [
        {
          id: 'q7',
          text: 'Some objections to blanket returns of all objects from Benin have come from specialists in the field who are concerned about preservation of objects or their access to global scholars.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '49'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        },
        {
          id: 'q8',
          text: 'Writing in The Atlantic, David Frum has pointed out that scholars and collectors had to battle for decades in the 20th century to gain acceptance for African art – to have great African art displayed in museums as the equal of art from anywhere else in the world, instead of being derided as ‘primitive’.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '50'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        }
      ],
      reception: [
        {
          id: 'q9',
          text: 'Britain’s standard justificatory refrain questions Africa’s ability to properly protect its stolen patrimony.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '62'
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
          text: 'Yet, discoveries of widespread thefts revealed systematic failures of security at the British Museum.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '62'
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
      id: 'oba-ownership-and-royal-museum',
      category: 'official',
      holders: [
        { kind: 'organization', name: 'Oba of Benin and the Benin Traditional Council' }
      ],
      statements: [
        {
          id: 'q11',
          text: 'For avoidance of doubts, His Royal Majesty, Omo N’ Edo Uku Akpolokpolo, Oba Ewuare II, Oba of Benin remains the legitimate custodian of all insignia, symbols and such other artifacts depicting the rich cultural heritage of the Benin people.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '11'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        },
        {
          id: 'q12',
          text: 'Regardless of the resistance in some quarters, the return of stolen art is the right thing to do. Some say that they acquired their own collections. This is like saying, well, I know this item was originally stolen but because I bought it somewhere, then I’m okay. That notion is completely wrong and unfortunate.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-10-27-ceremony-to-complete-return-of-benin-bronze',
            loc: { section: 'Ceremony to complete the return of Benin Bronze', para: '18' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://www.abdn.ac.uk/news/15479/' }
        },
        {
          id: 'q13',
          text: 'In any event, we thank the University of Aberdeen for this noble act of returning our bronze work.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-10-27-ceremony-to-complete-return-of-benin-bronze',
            loc: { section: 'Ceremony to complete the return of Benin Bronze', para: '20' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://www.abdn.ac.uk/news/15479/' }
        }
      ],
      reception: [
        {
          id: 'q14',
          text: 'Skeptics perceived the Oba’s claim that the returning treasures be housed in a museum proximate to his palace instead of in a state museum as a curious paradox for restitution.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '116'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
          }
        },
        {
          id: 'q15',
          text: 'It follows from the Oba’s claims that the Benin Bronzes are still the property of the community and that he cannot deal with the returns independent of carrying along the community.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '97'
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
      id: 'federal-government-custody-and-demand',
      category: 'official',
      holders: [
        { kind: 'state', name: 'Federal Government of Nigeria' }
      ],
      statements: [
        {
          id: 'q16',
          text: 'Before now, they said we did not make a demand, but in October last year, almost nine months ago we made a formal request for the return of the artefacts especially the Benin bronzes for which we have not got any response… We also made it clear to them that they cannot hide under legislation and no Act of Parliament will make what you have stolen to become yours.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '18'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        },
        {
          id: 'q17',
          text: 'Nigeria warmly welcomes the return of the Benin Bronze Head by the University of Aberdeen and once again calls on all individuals, organizations and countries in possession of Nigerian artefacts to voluntarily return them to where they belong – Nigeria.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-10-27-ceremony-to-complete-return-of-benin-bronze',
            loc: { section: 'Ceremony to complete the return of Benin Bronze', para: '24' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://www.abdn.ac.uk/news/15479/' }
        }
      ],
      reception: [
        {
          id: 'q18',
          text: 'Justified as legitimate acquisitions for over a century by the colonial powers, such tragic events of cultural larceny are now unequivocally delegitimized in international law.',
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
          id: 'q19',
          text: 'The provenance of the returned objects, which was not in question, traced the origin to the Benin monarchy, whose demands for the returns predated Nigeria’s existence as an independent sovereign state.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '75'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
          }
        },
        {
          id: 'q20',
          text: 'However, international rules for state-to-state negotiation gave the federal government legal competence as Nigeria’s representative to accept the returning Benin Bronzes.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '75'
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
