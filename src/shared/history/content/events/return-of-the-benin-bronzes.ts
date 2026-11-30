import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'return-of-the-benin-bronzes',
  names: [
    { text: 'Return of the Benin Bronzes', lang: 'en', role: 'primary' }
  ],
  researched: '2026-10-19',
  type: 'cultural',
  start: {
    alts: [
      {
        value: { d: '2019-11-27' },
        cites: [
          {
            source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
            loc: { section: 'Legacy of Slavery Working Party recommendations', para: '2' }
          },
          {
            source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
            loc: { section: 'Legacy of Slavery Working Party recommendations', para: '4' }
          }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa', 'europe'],
  prominence: 2,
  places: [
    {
      ref: 'place:cambridge-england',
      cites: [
        {
          source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
          loc: { section: 'Jesus College returns Benin Bronze in world first', para: '5' }
        }
      ]
    },
    {
      ref: 'place:aberdeen',
      cites: [
        {
          source: 'aberdeen-2021-10-27-ceremony-to-complete-return-of-benin-bronze',
          loc: { section: 'Ceremony to complete the return of Benin Bronze', para: '7' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:kingdom-of-benin',
      cites: [
        {
          source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
          loc: { section: 'Legacy of Slavery Working Party recommendations', para: '7' }
        }
      ]
    },
    {
      ref: 'polity:federal-republic-of-germany',
      cites: [
        {
          source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
          loc: {
            section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
            para: '24'
          }
        }
      ]
    }
  ],
  participants: [
    {
      name: 'Ewuare II',
      role: 'head-of-state',
      cites: [
        {
          source: 'jesus-college-2021-10-15-benin-bronze-october-return-date-agreed',
          loc: { section: 'Benin Bronze October return date agreed', para: '6' }
        }
      ]
    },
    {
      name: 'Sonita Alleyne',
      role: 'participant',
      cites: [
        {
          source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
          loc: { section: 'Jesus College returns Benin Bronze in world first', para: '9' }
        }
      ]
    },
    {
      name: 'Abba Isa Tijani',
      role: 'participant',
      cites: [
        {
          source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
          loc: { section: 'Jesus College returns Benin Bronze in world first', para: '11' }
        }
      ]
    }
  ],
  related: [
    {
      ref: 'event:british-punitive-expedition-to-benin-1897',
      rel: 'related',
      cites: [
        {
          source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
          loc: { section: 'Legacy of Slavery Working Party recommendations', para: '6' }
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
          text: 'Jesus College today became the first institution in the world to return a Benin Bronze, presenting it to Nigeria’s National Commission for Museums and Monuments (NCMM).',
          lang: 'en',
          cite: {
            source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
            loc: { section: 'Jesus College returns Benin Bronze in world first', para: '5' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.jesus.cam.ac.uk/articles/jesus-college-returns-benin-bronze-world-first'
          }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q2',
          text: 'A number of museums have been discussing the Benin bronzes in their collections and are supporting the creation of the Edo Museum of West African Art in Benin City to display the returned items under agreements wrought by all parties.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '12' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
          }
        },
        {
          id: 'q3',
          text: 'There is no doubt that the statue was looted directly from the Court of Benin as part of the punitive expedition of 1897 and given to the College in 1905 by the father of a Jesus College student.',
          lang: 'en',
          cite: {
            source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
            loc: { section: 'Legacy of Slavery Working Party recommendations', para: '6' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.jesus.cam.ac.uk/articles/legacy-slavery-working-party-recommendations'
          }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q4',
          text: 'Museum donors are moving faster to return objects than the Nigerian government is to provide a home for them.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '20'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        },
        {
          id: 'q5',
          text: 'Some museums have already returned objects to the NCMM while others have legally transferred ownership to the Nigerian government, sometimes with agreements to retain some objects on long term loan.',
          lang: 'en',
          cite: {
            source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
            loc: {
              section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
              para: '20'
            }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
          }
        },
        {
          id: 'q6',
          text: 'In a stark policy flip-flop by the current presidency of Bola Tinubu, the National Commission for Museums and Monuments (NCMM) will now take over the custodial responsibility for restituted objects.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '109'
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
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '2019-11-27' },
            cites: [
              {
                source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
                loc: { section: 'Legacy of Slavery Working Party recommendations', para: '2' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q7',
        text: 'Following interim recommendations from our Legacy of Slavery Working Party (LSWP), Jesus College has decided that a Benin Bronze statue of a cockerel will be returned, and that we will acknowledge and contextualise Tobias Rustat’s role in our history.',
        lang: 'en',
        cite: {
          source: 'jesus-college-2019-11-27-legacy-of-slavery-working-party-recommendations',
          loc: { section: 'Legacy of Slavery Working Party recommendations', para: '4' }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://www.jesus.cam.ac.uk/articles/legacy-slavery-working-party-recommendations'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '2021-03-25' },
            cites: [
              {
                source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
                loc: { section: 'University to return Benin bronze', para: '3' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q8',
        text: 'The University of Aberdeen is to return a Benin bronze - a sculpture looted by British soldiers in Nigeria in one of the most notorious examples of the pillaging of cultural treasures associated with 19th century European colonial expansion.',
        lang: 'en',
        cite: {
          source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
          loc: { section: 'University to return Benin bronze', para: '7' }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '2021-10-27' },
            cites: [
              {
                source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
                loc: { section: 'Jesus College returns Benin Bronze in world first', para: '2' }
              },
              {
                source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
                loc: { section: 'Jesus College returns Benin Bronze in world first', para: '5' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q9',
        text: 'Delegates from Nigeria and Benin took part in a ceremony to complete the handover process and celebrate the rightful return of the Bronze.',
        lang: 'en',
        cite: {
          source: 'jesus-college-2021-10-27-jesus-college-returns-benin-bronze-in-world-first',
          loc: { section: 'Jesus College returns Benin Bronze in world first', para: '6' }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://www.jesus.cam.ac.uk/articles/jesus-college-returns-benin-bronze-world-first'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '2022-04-14' },
            cites: [
              {
                source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
                loc: {
                  section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
                  para: '23'
                }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q10',
        text: 'Glasgow Museums announced the return of 17 Benin bronzes on April 14, 2022.',
        lang: 'en',
        cite: {
          source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
          loc: {
            section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
            para: '23'
          }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '2022-06' },
            cites: [
              {
                source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
                loc: {
                  section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
                  para: '23'
                }
              },
              {
                source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
                loc: {
                  section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
                  para: '24'
                }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q11',
        text: 'In June, the Smithsonian Institution in Washington DC voted to return 29 Benin bronzes from the National Museum of African Art.',
        lang: 'en',
        cite: {
          source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
          loc: {
            section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
            para: '24'
          }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '2022-07' },
            cites: [
              {
                source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
                loc: {
                  section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
                  para: '23'
                }
              },
              {
                source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
                loc: {
                  section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
                  para: '24'
                }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q12',
        text: 'In July, Germany delivered two bronzes to cultural authorities while announcing the legal transfer of 1100 more objects to Nigeria, whose status as returns or loans back to German museums would later be negotiated.',
        lang: 'en',
        cite: {
          source: 'fitz-gibbon-2022-where-will-benin-bronzes-go',
          loc: {
            section: 'Where will Benin bronzes go? Nigerian government, Edo Museum or Oba?',
            para: '24'
          }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://culturalpropertynews.org/where-will-benin-bronzes-go-nigerian-government-edo-museum-or-oba/'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '2023-03-23' },
            cites: [
              {
                source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
                loc: {
                  section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
                  para: '46'
                }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q13',
        text: 'On 23 March 2023, Nigeria’s President Muhammadu Buhari decreed that the “ownership of the artefacts… is vested in the Oba.”',
        lang: 'en',
        cite: {
          source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
          loc: { section: 'Abstract' }
        },
        provenance: {
          via: 'web',
          at: '2026-10-19',
          url: 'https://www.cambridge.org/core/journals/journal-of-african-history/article/traditional-institutions-and-cultural-heritage-law-the-case-of-benin-bronzes/DC3CA3CDDF55BDE9CF216CAE2AE11DA6'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Unterzeichnung_Vereinbarung_zur_Eigentums%C3%BCbertragung_Benin-Bronzen_der_Stadt_K%C3%B6ln_an_Nigeria-4653.jpg/1280px-Unterzeichnung_Vereinbarung_zur_Eigentums%C3%BCbertragung_Benin-Bronzen_der_Stadt_K%C3%B6ln_an_Nigeria-4653.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Unterzeichnung_Vereinbarung_zur_Eigentums%C3%BCbertragung_Benin-Bronzen_der_Stadt_K%C3%B6ln_an_Nigeria-4653.jpg',
    credit: { creator: 'Raimond Spekking' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  }
})
