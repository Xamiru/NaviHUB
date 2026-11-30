import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'the-mongol-impact-on-russia',
  about: ['polity:kievan-rus', 'event:mongol-invasion-of-kievan-rus'],
  topic: 'consequences',
  framing: {
    id: 'q1',
    text: 'Historians have debated the long-term influence of Mongol rule on Russian society.',
    lang: 'en',
    cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '23' } },
    provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
  },
  positions: [
    {
      id: 'the-russia-study-account',
      category: 'scholarly',
      holders: [
        {
          kind: 'organization',
          name: 'Library of Congress, Federal Research Division (Russia: A Country Study)'
        }
      ],
      statements: [
        {
          id: 'q2',
          text: 'The Mongols have been blamed for the destruction of Kievan Rus\', the breakup of the "Russian" nationality into three components, and the introduction of the concept of "oriental despotism" into Russia.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '23' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        },
        {
          id: 'q3',
          text: 'Historians also credit the Mongol regime with an important role in the development of Muscovy as a state.',
          lang: 'en',
          cite: { source: 'loc-russia-country-study-1996', loc: { section: 'History', para: '23' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/russia/2.htm' }
        }
      ]
    },
    {
      id: 'administrative-contributions-and-a-lasting-heritage',
      category: 'scholarly',
      holders: [
        {
          kind: 'organization',
          name: 'Library of Congress, Federal Research Division (Mongolia: A Country Study)'
        }
      ],
      statements: [
        {
          id: 'q4',
          text: 'Despite the destruction caused by their invasion, the Mongols made valuable contributions to administrative practices. Through their presence, which in some ways checked the influence of European Renaissance ideas in Russia, they helped reemphasize traditional ways. This Mongol--or Tatar as it became known--heritage has much to do with Russia\'s distinctiveness from the other nations of Europe.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Mongol Decline', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/22.htm' }
        },
        {
          id: 'q5',
          text: 'The reason the Mongols did not occupy Russia itself, but left its administration to local princes, was not inability to administer a society that was both urban and agrarian, or Russian resistance. Rather, some historians believe that Russia had little to offer the Mongols in terms of produce or trade routes, and even tax revenues were insignificant compared with the wealth of the southern realms under their control.',
          lang: 'en',
          cite: {
            source: 'loc-mongolia-country-study-1989',
            loc: { section: 'The Golden Horde', para: '4' }
          },
          provenance: { via: 'web', at: '2026-11-20', url: 'http://countrystudies.us/mongolia/21.htm' }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
