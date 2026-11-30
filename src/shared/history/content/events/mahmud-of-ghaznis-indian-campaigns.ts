import { defineEvent } from '../../schema'

export default defineEvent({
  id: 'mahmud-of-ghaznis-indian-campaigns',
  names: [
    { text: 'Mahmud of Ghazni’s Indian campaigns', lang: 'en', role: 'primary' }
  ],
  researched: '2026-11-21',
  type: 'war',
  start: {
    alts: [
      {
        value: { d: '0997' },
        cites: [
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '1' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress (country studies)' }
        ]
      }
    ]
  },
  end: {
    alts: [
      {
        value: { d: '1027' },
        cites: [
          {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '1' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress (country studies)' }
        ]
      }
    ]
  },
  regions: ['south-asia', 'iran'],
  prominence: 2,
  places: [
    {
      ref: 'place:somnath',
      cites: [
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
        }
      ]
    },
    {
      ref: 'place:lahore',
      cites: [
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '11' }
        }
      ]
    },
    {
      ref: 'place:multan',
      cites: [
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
        }
      ]
    }
  ],
  polities: [
    {
      ref: 'polity:ghaznavid-empire',
      cites: [
        {
          source: 'loc-uzbekistan-country-study-1996',
          loc: { section: 'Mawarannahr', para: '2' }
        }
      ]
    }
  ],
  participants: [
    {
      ref: 'person:mahmud-of-ghazni',
      role: 'leader',
      cites: [
        {
          source: 'loc-india-country-study-1995',
          loc: { section: 'The Coming of Islam', para: '1' }
        }
      ]
    },
    {
      name: 'Jaypāl',
      role: 'combatant',
      cites: [
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
        }
      ]
    },
    {
      name: 'Abu’l-Fatḥ Dāwud b. Naṣr',
      role: 'combatant',
      cites: [
        {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
        }
      ]
    }
  ],
  related: [
    { ref: 'event:ghaznavid-loss-of-khorasan-and-the-indian-rump', rel: 'followed-by' }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Mahmud of Ghazni (971-1030), who was also known as the "Sword of Islam," mounted seventeen plundering expeditions between 997 and 1027 into North India, annexing Punjab as his eastern province.',
          lang: 'en',
          cite: {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/india/10.htm' }
        }
      ]
    },
    {
      kind: 'consequences',
      quotes: [
        {
          id: 'q2',
          text: 'By the end of Maḥmud’s reign (r. 998-1030) the Muslims had, it was true, secured a permanent foothold in the middle Indus valley, that is, the western Punjab, with Lahore as its capital, but it was to be the Ghurids and their epigone, the Slave Kings of Delhi, who really began the process of definitively implanting Islam across northern India as far east as Bengal.',
          lang: 'en',
          cite: {
            source: 'iranica-bosworth-mahmud-b-sebuktegin',
            loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
          }
        },
        {
          id: 'q3',
          text: 'Mahmud\'s conquest of Punjab foretold ominous consequences for the rest of India, but the Rajputs appear to have been both unprepared and unwilling to change their military tactics, which ultimately collapsed in the face of the swift and punitive cavalry of the Afghans and Turkic peoples.',
          lang: 'en',
          cite: {
            source: 'loc-india-country-study-1995',
            loc: { section: 'The Coming of Islam', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'http://countrystudies.us/india/10.htm' }
        }
      ]
    }
  ],
  course: [
    {
      date: {
        alts: [
          {
            value: { d: '1001' },
            cites: [
              {
                source: 'iranica-bosworth-mahmud-b-sebuktegin',
                loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q4',
        text: 'The Rājā Jaypāl and Wayhind were attacked in 391/1001, with further campaigns subsequently against Jaypāl’s successors Anandpāl, Triločanpāl, and Bhimpāl, but it was not until after several further campaigns that the Hendušāh line was finally ended in 417/1026.',
        lang: 'en',
        cite: {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1006' },
            cites: [
              {
                source: 'iranica-bosworth-mahmud-b-sebuktegin',
                loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q5',
        text: 'Raids of 396/1006 and 401/1010 against Multan put an end to the rule of the Ismaʿili chief there, Abu’l-Fatḥ Dāwud b. Naṣr, who had until then acknowledged as his suzerain the distant Fatimid caliph in Egypt.',
        lang: 'en',
        cite: {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
        }
      }
    },
    {
      date: {
        alts: [
          {
            value: { d: '1025', notAfter: '1026' },
            cites: [
              {
                source: 'iranica-bosworth-mahmud-b-sebuktegin',
                loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
              }
            ]
          }
        ]
      },
      quote: {
        id: 'q6',
        text: 'Maḥmud gained special kudos in orthodox Sunni circles by his spectacular march of 416/1025-26 across the Thar desert of Sind and western Rajasthan into the Kathiawar peninsular, where the great idol-temple and shrine of Somnath, which contained a linga of the Moon-God Mahādeva, was besieged and then plundered, with fabulous quantities of booty, said to amount to 20 million dinars, being brought back to Ghazna.',
        lang: 'en',
        cite: {
          source: 'iranica-bosworth-mahmud-b-sebuktegin',
          loc: { section: 'MAḤMUD B. SEBÜKTEGIN', para: '10' }
        },
        provenance: {
          via: 'web',
          at: '2026-11-21',
          url: 'https://www.iranicaonline.org/articles/mahmud-b-sebuktegin'
        }
      }
    }
  ],
  hero: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Mahmud_of_Ghazni%27s_fight_against_the_Raja_of_Bhatiya.jpg/1280px-Mahmud_of_Ghazni%27s_fight_against_the_Raja_of_Bhatiya.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Mahmud_of_Ghazni%27s_fight_against_the_Raja_of_Bhatiya.jpg',
    credit: { institution: 'Jāmiʿ al-tawārīkh (Rashid al-Din)' },
    license: { id: 'public-domain' }
  }
})
