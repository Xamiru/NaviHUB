import { definePerson } from '../../schema'

export default definePerson({
  id: 'anvari',
  names: [
    { text: 'Anvari', lang: 'en', role: 'primary' },
    {
      text: 'Awḥad-al-Dīn Anwarī',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '1' } }
      ]
    },
    { text: 'اوحدالدین انوری', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1189' },
        cites: [
          { source: 'loc-name-authority-anvari', loc: { section: 'MARC fields 046 and 100' } },
          {
            source: 'iranica-meneghini-correale-saljuqs-v-literature',
            loc: { section: 'SALJUQS v. Literature', para: '7' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1190' },
        cites: [
          { source: 'loc-name-authority-anvari', loc: { section: 'MARC fields 046 and 100' } }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1169', approx: true },
        cites: [
          { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '6' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'M. Mīnovī' }
        ]
      },
      {
        value: { d: '1160', approx: true },
        cites: [
          { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '6' } }
        ],
        heldBy: [
          { kind: 'scholar', name: 'M. Qazvīnī' }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['writer'],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Anvari_Entertains_in_a_Summer_House_%28painting%2C_verso%3B_text%2C_recto%29%2C_folio_109_from_a_manuscript_of_the_Divan_of_Anvari.jpg/1280px-Anvari_Entertains_in_a_Summer_House_%28painting%2C_verso%3B_text%2C_recto%29%2C_folio_109_from_a_manuscript_of_the_Divan_of_Anvari.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Anvari_Entertains_in_a_Summer_House_(painting,_verso;_text,_recto),_folio_109_from_a_manuscript_of_the_Divan_of_Anvari.jpg',
    credit: { institution: 'Harvard Art Museums' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'As a successful poet of the court, Anwarī sang the praise of many courtiers and officials of the Saljuq state',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '4' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/anwari'
          }
        },
        {
          id: 'q2',
          text: 'ANWARĪ, AWḤAD-AL-DĪN MOḤAMMAD (or ʿALĪ), poet at the court of the Saljuqs in the 6th/12th century.',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '1' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/anwari'
          }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q3',
          text: 'Anwarī was born at an unknown date in the Dašt-e Ḵāvarān near the small town of Abīvard which lies between Saraḵs and Nesā; some sources specify Bādana (Faṣīḥī, Moǰmal II, p. 267) or Badana (Dawlatšāh, ed. Browne, p. 83) as his ancestral village.',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '2' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/anwari'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q4',
          text: 'Anwarī states in a poem that his father was a courtier who attended a Saljuq princess',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '3' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/anwari'
          }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q5',
          text: 'An often quoted quatrain of Jāmī declares Anwarī one of the three or four “prophets” of Persian poetry',
          lang: 'en',
          cite: { source: 'iranica-de-bruijn-anwari', loc: { section: 'ANWARI', para: '7' } },
          provenance: {
            via: 'web',
            at: '2026-11-21',
            url: 'https://www.iranicaonline.org/articles/anwari'
          }
        }
      ]
    }
  ]
})
