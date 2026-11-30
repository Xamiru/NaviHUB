import { definePerson } from '../../schema'

export default definePerson({
  id: 'batu-khan',
  names: [
    { text: 'Batu Khan', lang: 'en', role: 'primary' },
    { text: 'Бат хаан', lang: 'mn', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1207' },
        cites: [
          {
            source: 'loc-name-authority-batu-khan',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1208' },
        cites: [
          {
            source: 'loc-name-authority-batu-khan',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1255' },
        cites: [
          {
            source: 'loc-name-authority-batu-khan',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      },
      {
        value: { d: '1256' },
        cites: [
          {
            source: 'loc-name-authority-batu-khan',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      }
    ]
  },
  regions: ['russia-central-asia', 'europe'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'Khan of the Golden Horde',
      polity: 'polity:golden-horde',
      cites: [
        {
          source: 'iranica-jackson-mongols-i-the-people',
          loc: { section: 'MONGOLS i. The people', para: '7' }
        },
        { source: 'iranica-jackson-golden-horde', loc: { section: 'GOLDEN HORDE', para: '1' } }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/King_Batu_and_his_nobles%2C_miniature_from_a_Persian_manuscript._13th_century._Paris%2C_Biblioth%C3%A8que_Nationale_De_France.jpg/1280px-King_Batu_and_his_nobles%2C_miniature_from_a_Persian_manuscript._13th_century._Paris%2C_Biblioth%C3%A8que_Nationale_De_France.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:King_Batu_and_his_nobles,_miniature_from_a_Persian_manuscript._13th_century._Paris,_Biblioth%C3%A8que_Nationale_De_France.jpg',
    credit: { institution: 'Bibliothèque nationale de France' },
    license: { id: 'public-domain' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'Juči predeceased his father and was succeeded by his son Batu (Bātu), the effective founder of the Mongol power centered on the Pontic and Caspian steppes and known in Russian history as the Golden Horde.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '7' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q2',
          text: 'The European expedition was to be a major Mongol effort, comparable in scope to the war against China. It was to become a catastrophe of monumental proportions for medieval East Europeans, who were confronted with devastating wars and serious social disruption. Nominal command was to be exercised by Batu, because this was the part of the world he had inherited from Chinggis.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Subetei and the European Expedition', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/15.htm' }
        },
        {
          id: 'q3',
          text: 'Except for the descendants of Ogedei and Chagadai, most of the royal princes thought that Batu should be elected khan. By this time, however, Batu had decided that he preferred the steppes of the Volga to the steppes of Mongolia.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'Mengke and the War in China', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/17.htm' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q4',
          text: 'The Golden Horde of Batu had more time and more room for expansion of its territories than any other Mongol khanate.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Golden Horde', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/21.htm' }
        }
      ]
    }
  ]
})
