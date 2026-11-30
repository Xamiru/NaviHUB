import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'the-pax-mongolica',
  about: ['polity:mongol-empire', 'event:kublai-khan-and-the-yuan-dynasty'],
  topic: 'historiography',
  positions: [
    {
      id: 'exchange-followed-mongol-rule',
      category: 'scholarly',
      holders: [
        {
          kind: 'organization',
          name: 'Library of Congress, Federal Research Division (Mongolia: A Country Study)'
        }
      ],
      statements: [
        {
          id: 'q1',
          text: 'The Golden Horde capital at Sarai became a prosperous center of commerce. Here, as in China, Mongol rule meant free trade, the exchange of goods between the East and the West, and also broad religious toleration.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Golden Horde', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/21.htm' }
        },
        {
          id: 'q2',
          text: 'Although there never was a "Pax Mongolica," the spread of the Mongol polity across Eurasia resulted in a large measure of cultural exchange.',
          lang: 'en',
          cite: { source: 'loc-mongolia-country-study-1989', loc: { section: 'History', para: '4' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/3.htm' }
        }
      ]
    },
    {
      id: 'exchange-but-not-peace',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Peter Jackson' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'The union of much of Asia under a single imperial government unquestionably facilitated long-distance commerce and travel.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q4',
          text: 'The notion of a pax Mongolica, however, must be severely qualified for the era after 1261-2, when the different Mongol khanates were often at war.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        },
        {
          id: 'q5',
          text: 'Following the outbreak of their conflict, Hulāgu and Barka in 662/1263-4 each ordered the massacre of groups of merchants in the other’s service and confiscated their goods, with the result that trade came to a halt',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-mongols-i-the-people',
            loc: { section: 'MONGOLS i. The people', para: '16' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/mongols'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
