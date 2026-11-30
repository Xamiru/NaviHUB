import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'rashid-al-dins-account-as-a-source',
  about: ['event:jami-al-tawarikh', 'event:ghazans-reforms', 'person:rashid-al-din'],
  topic: 'historiography',
  positions: [
    {
      id: 'caution-about-an-interested-witness',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Reuven Amitai', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q1',
          text: 'The reports on the poor state of the economy that Ḡāzān met upon his rise to power, and the extent of these reforms (and their execution), should be taken with some reservations, since Rašid al-Din is virtually our only source for these matters and he himself was heavily involved in their implementation.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q2',
          text: 'Our understanding of the problem is certainly colored by the account of Rašid-al-Din.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '28' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        }
      ]
    },
    {
      id: 'official-but-matter-of-fact',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Charles Melville', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q3',
          text: 'Rašid-al-Din is remarkably frank about the shortcomings of early Mongol rule in Persia, but he is seldom overtly judgmental, offering little by way of personal opinion and even less of the moralizing tone that was a conspicuous aspect of the work of earlier historians such as Jovayni.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q4',
          text: 'The Jāmeʿ-al-tawāriḵ, then, is an official history, but it is characterized by a matter-of-fact tone and a refreshing absence of sycophantic flattery, even in the sections on Ḡāzān Khan himself, though the description of his reign is the main goal and purpose of the work',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '13' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        },
        {
          id: 'q5',
          text: 'This undoubtedly provides an idealized vision of the state that owes much to Rašid-al-Din’s own initiative; nevertheless, he could not have written in the way he did without a very real respect for Ḡāzān’s ability and character, and absolute confidence in his support.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-jame-al-tawarik',
            loc: { section: 'JĀMEʿ AL-TAWĀRIḴ', para: '14' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/jame-al-tawarik'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
