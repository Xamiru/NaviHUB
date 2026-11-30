import { definePolity } from '../../schema'

export default definePolity({
  id: 'kingdom-of-benin',
  names: [
    { text: 'Kingdom of Benin', lang: 'en', role: 'primary' },
    {
      text: 'Benin Kingdom',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'artic-benin-palace', loc: { section: 'The Oba’s Palace', para: '1' } }
      ]
    },
    {
      text: 'Edo kingdom of Benin',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-nigeria-country-study-1991',
          loc: { section: 'Early States Before 1500', para: '1' }
        }
      ]
    },
    {
      text: 'Great Benin',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
      ]
    }
  ],
  researched: '2026-10-19',
  polityType: 'kingdom',
  start: {
    alts: [
      {
        value: { d: '1200', approx: true },
        cites: [
          {
            source: 'artic-benin-exhibthemes',
            loc: { section: 'Exhibition Themes', para: '2' }
          },
          { source: 'artic-benin-overview', loc: { section: 'Overview', para: '3' } }
        ],
        heldBy: [
          { kind: 'organization', name: 'The Art Institute of Chicago' }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1897' },
        cites: [
          {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '2' }
          },
          { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } }
        ]
      }
    ]
  },
  regions: ['subsaharan-africa'],
  prominence: 2,
  capitals: [
    {
      ref: 'place:benin-city',
      cites: [
        { source: 'artic-benin-palace', loc: { section: 'The Oba’s Palace', para: '1' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Benin City was the centre of a powerful and long-lasting kingdom in West Africa of the Edo people, renowned for its tradition of high-quality metalworking from at least the 17th century.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '17' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
          }
        },
        {
          id: 'q2',
          text: 'Political power and religious authority resided in the oba (king), who according to tradition was descended from the Ife dynasty.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'Early States Before 1500', para: '9' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/5.htm' }
        }
      ]
    },
    {
      kind: 'background',
      quotes: [
        {
          id: 'q3',
          text: 'According to oral traditions, in the ancient past the Benin Kingdom and its people, the Edo, were ruled by the Ogiso, literally "Rulers of the Sky."',
          lang: 'en',
          cite: {
            source: 'artic-benin-exhibthemes',
            loc: { section: 'Exhibition Themes', para: '1' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/exhibthemes/' }
        },
        {
          id: 'q4',
          text: 'The predominant one suggests that as the leadership of the Ogiso failed, the Edo village chiefs of Benin sent a messenger to the ancient city of Ile-Ife asking its divine ruler to send a leader to restore order. The Ife king sent his son to rule, but the son was unhappy in Benin and returned home, though not before conceiving a child with the daughter of an Edo village chief. Their son inherited the throne and was crowned Oba Eweka I around 1200.',
          lang: 'en',
          cite: {
            source: 'artic-benin-exhibthemes',
            loc: { section: 'Exhibition Themes', para: '2' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/exhibthemes/' }
        },
        {
          id: 'q5',
          text: 'During the fifteenth century, Oyo and Benin surpassed Ife as political and economic powers, although Ife preserved its status as a religious center even after its decline.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'Early States Before 1500', para: '7' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/5.htm' }
        },
        {
          id: 'q6',
          text: 'The oba’s vast palace complex is the administrative and religious heart of the Benin Kingdom. It has stood in the same location in Benin City for at least 700 years, though its size has expanded and contracted over time.',
          lang: 'en',
          cite: { source: 'artic-benin-palace', loc: { section: 'The Oba’s Palace', para: '1' } },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/palace/' }
        }
      ]
    },
    {
      kind: 'course',
      quotes: [
        {
          id: 'q7',
          text: 'The 15th and 16th centuries are often called Benin’s Golden Age.',
          lang: 'en',
          cite: { source: 'artic-benin-warrior', loc: { section: 'The Warrior Obas', para: '1' } },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/warrior/' }
        },
        {
          id: 'q8',
          text: 'At its apogee in the sixteenth and seventeenth centuries, Benin even encompassed parts of southeastern Yorubaland and the small Igbo area on the western bank of the Niger.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'Early States Before 1500', para: '10' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/5.htm' }
        },
        {
          id: 'q9',
          text: 'Responsibility for administering the urban complex lay with sixty trade guilds, each with its own quarter, whose membership cut across clan affiliations and owed its loyalty directly to the oba.',
          lang: 'en',
          cite: {
            source: 'loc-nigeria-country-study-1991',
            loc: { section: 'Early States Before 1500', para: '9' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'http://countrystudies.us/nigeria/5.htm' }
        },
        {
          id: 'q10',
          text: 'The Iwebo association includes the royal artisan guilds, along with servants as diverse as dancers, drummers, astrologists, meteorologists, cannoneers, leopard hunters, and horn blowers.',
          lang: 'en',
          cite: {
            source: 'artic-benin-court',
            loc: { section: 'The Hierarchy at Court', para: '3' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/court/' }
        },
        {
          id: 'q11',
          text: 'The first English expedition to Benin was in 1553; after that time a considerable trade grew up between England and that country, ivory, palm-oil and pepper being the chief commodities exported from Benin.',
          lang: 'en',
          cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
          }
        },
        {
          id: 'q12',
          text: 'The Dutch afterwards established factories and maintained them for a considerable time, chiefly with a view to the slave trade.',
          lang: 'en',
          cite: { source: 'britannica-1911-benin', loc: { section: 'Benin', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Benin'
          }
        },
        {
          id: 'q13',
          text: 'Benin’s Golden Age in the 15th and 16th centuries came to an end when Oba Ohuan (enthroned c. 1608) died without an heir.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conflict',
            loc: { section: 'Internal Conflict and Ritual Intensification', para: '1' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conflict/' }
        },
        {
          id: 'q14',
          text: 'In March 1892 Captain H. L. Gallwey, British vice-consul, succeeded in concluding a treaty with the king Overami.',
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
      kind: 'aftermath',
      quotes: [
        {
          id: 'q15',
          text: 'The expansion of British trade and colonial control in the later 19th century brought it into conflict with the kingdom of Benin, ultimately leading, in 1897, to the city being attacked and destroyed by a British military expedition, the “Benin Punitive Expedition”, with many inhabitants killed.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '18' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
          }
        },
        {
          id: 'q16',
          text: 'After the removal of the king in September 1897 a council of chiefs was appointed.',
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
      kind: 'legacy',
      quotes: [
        {
          id: 'q17',
          text: 'While the Edo people maintained a strong connection to the oba, the monarchy was reconfigured to be secondary to the colonial system, and later to the Federal Republic of Nigeria.',
          lang: 'en',
          cite: {
            source: 'artic-benin-conquest',
            loc: { section: 'The British Conquest of Benin and the Oba’s Return', para: '5' }
          },
          provenance: { via: 'web', at: '2026-10-19', url: 'https://archive.artic.edu/benin/conquest/' }
        },
        {
          id: 'q18',
          text: 'Benin’s royal dynasty has derived from the same lineage for eight centuries.',
          lang: 'en',
          cite: {
            source: 'obiora-2025-traditional-institutions-and-cultural-heritage-law',
            loc: {
              section: 'Traditional Institutions and Cultural Heritage Law: The Case of Benin Bronzes',
              para: '67'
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
          text: 'The thousands of religious and cultural treasures seized have become known as the Benin bronzes.',
          lang: 'en',
          cite: {
            source: 'aberdeen-2021-03-25-university-to-return-benin-bronze',
            loc: { section: 'University to return Benin bronze', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-10-19',
            url: 'https://www.abdn.ac.uk/research/interdisciplinary/news/14790/'
          }
        }
      ]
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/AMH-6859-KB_View_of_the_city_of_Benin.jpg/1280px-AMH-6859-KB_View_of_the_city_of_Benin.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:AMH-6859-KB_View_of_the_city_of_Benin.jpg',
    credit: {
      institution: 'Koninklijke Bibliotheek, The Hague (Atlas of Mutual Heritage)',
      creator: 'Jacob van Meurs'
    },
    license: { id: 'public-domain' }
  }
})
