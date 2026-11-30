import { definePerson } from '../../schema'

export default definePerson({
  id: 'hulegu',
  names: [
    { text: 'Hulagu Khan', lang: 'en', role: 'primary' },
    {
      text: 'Hülegü',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '1' } }
      ]
    },
    { text: 'هولاکو خان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1215', approx: true },
        cites: [
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '1' } }
        ]
      },
      {
        value: { d: '1217' },
        cites: [
          { source: 'loc-name-authority-hulegu', loc: { section: 'Hülegü, 1217-1265' } }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1265-02-08' },
        cites: [
          { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '1' } },
          { source: 'loc-name-authority-hulegu', loc: { section: 'Hülegü, 1217-1265' } }
        ]
      }
    ]
  },
  regions: ['iran', 'mena'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Il-khan',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1256' },
            cites: [
              {
                source: 'iranica-lane-tusi-nasir-al-din-biography',
                loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1265' },
            cites: [
              {
                source: 'iranica-lane-tusi-nasir-al-din-biography',
                loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-lane-tusi-nasir-al-din-biography',
          loc: { section: 'ṬUSI, NAṢIR-AL-DIN i. Biography', para: '3' }
        },
        { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '5' } }
      ]
    }
  ],
  portrait: {
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Hulagu_Khan_%28enthroned%29._Timurid_genealogy_1405-1409_%28Topkapi_Sarayi_M%C3%BCzesi%2C_H2152%29_f.38b.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Hulagu_Khan_(enthroned)._Timurid_genealogy_1405-1409_(Topkapi_Sarayi_M%C3%BCzesi,_H2152)_f.38b.jpg',
    credit: { institution: 'Topkapı Palace Museum' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'HULĀGU (Hülegü) KHAN, fifth son of Tolui (and thus grandson of Čengiz Khan) and Sorqoqtani Ḵā-tun, and founder of the Il-khanid dynasty (b. ca. 611/1215, d. 19 Rabiʿ II 663/8 February 1265).',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Virtually nothing is known of his childhood and early adulthood; a solitary anecdote relates that, in 621/1224 at the age of nine, he and his eleven-year-old brother Qubilai met their grandfather, on his return from his campaign in Transoxania and Iran.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Even before crossing the Oxus at the end of 1255, Hülegü had called upon all the local rulers who had previously submitted to the Mongols to come and reaffirm their loyalty.',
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
      kind: 'later-life',
      quotes: [
        {
          id: 'q4',
          text: 'Hülegü paid a certain amount of attention to intellectual matters.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '10' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        },
        {
          id: 'q5',
          text: 'It is doubtful whether Hülegü really harbored aspirations to become a Christian, but his sympathies for some Christians, at least, is clear.',
          lang: 'en',
          cite: { source: 'iranica-amitai-hulagu-khan', loc: { section: 'HULĀGU KHAN', para: '9' } },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/hulagu-khan'
          }
        }
      ]
    }
  ]
})
