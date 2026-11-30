import { defineInterpretation } from '../../schema'

export default defineInterpretation({
  id: 'ilkhanate-collapse-causes',
  about: ['event:death-of-abu-said-and-the-collapse-of-the-ilkhanate', 'polity:ilkhanate'],
  topic: 'causes',
  framing: {
    id: 'q1',
    text: 'The purges and rebellion of the previous generation or so had left their mark; there were virtually no Hülegüid scions to serve as ruler (Abu Saʿid had no sons), and in any event the senior Mongol grandees fell out among themselves, each supporting different pretenders.',
    lang: 'en',
    cite: {
      source: 'iranica-amitai-il-khanids-i-dynastic-history',
      loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '19' }
    },
    provenance: {
      via: 'web',
      at: '2026-11-20',
      url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
    }
  },
  positions: [
    {
      id: 'purges-and-the-grandees',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Reuven Amitai', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q2',
          text: 'A contemporary observer would probably not have discerned that the Il-khanate was nearing its end, but the rebellion of Irenjin and other tensions hint that the ties between the Hülegüid dynasty and the Mongol ruling class were weakening.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '19' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/il-khanids-i-dynastic-history'
          }
        },
        {
          id: 'q3',
          text: 'Ḡāzān’s regime commenced with the removal of several princes who were perceived as undermining his rule. He and his successors continued purging real and imagined royal conspirators, thereby dangerously reducing the pool of potential dynasts in the long run.',
          lang: 'en',
          cite: {
            source: 'iranica-amitai-il-khanids-i-dynastic-history',
            loc: { section: 'IL-KHANIDS i. DYNASTIC HISTORY', para: '12' }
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
      id: 'roots-not-clearly-in-abu-saids-reign',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Peter Jackson', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q4',
          text: 'For the modern historian it is tempting to locate the roots of the decline of Il-khanid Iran in Abū Saʿīd’s own time, but there are formidable obstacles to so doing.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        },
        {
          id: 'q5',
          text: 'We simply do not possess any source for Abū Saʿīd’s era comparable in authority and depth with Rašīd-al-dīn’s survey of Ḡāzān’s reign or even with Kāšānī’s inferior coverage of that of Öljeitü.',
          lang: 'en',
          cite: {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '11' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/abu-said-bahador-khan'
          }
        }
      ]
    },
    {
      id: 'a-weak-centre-and-the-chobanids',
      category: 'scholarly',
      holders: [
        { kind: 'scholar', name: 'Charles Melville', discipline: 'historian' }
      ],
      statements: [
        {
          id: 'q6',
          text: 'A Georgian chronicler, interestingly, dates the disintegration of the Il-khanate from Čobān ‘s death',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '8' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        },
        {
          id: 'q7',
          text: 'The sons of Temürtāš were treacherous and violent, and their rule was seen as a reversion to the early days of Mongol exploitation in Persia, before the reforming and stabilizing policies of Ḡāzān Khan; the absence of a paramount ruler strong enough to contain them left amirs, guided by their tribal interests, scope for internecine fighting and opportunistic loyalties.',
          lang: 'en',
          cite: {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '20' }
          },
          provenance: {
            via: 'web',
            at: '2026-11-20',
            url: 'https://www.iranicaonline.org/articles/chobanids'
          }
        }
      ]
    }
  ],
  researched: '2026-11-20'
})
