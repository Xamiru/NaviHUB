import { definePerson } from '../../schema'

export default definePerson({
  id: 'amir-chupan',
  names: [
    { text: 'Amir Chupan', lang: 'en', role: 'primary' },
    {
      text: 'Čobān',
      lang: 'en',
      role: 'alternative',
      cites: [
        { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '1' } }
      ]
    },
    { text: 'امیر چوپان', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-20',
  born: {
    alts: [
      {
        value: { d: '1262', approx: true },
        cites: [
          { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '1' } }
        ]
      }
    ]
  },
  died: {
    alts: [
      {
        value: { d: '1327-11' },
        cites: [
          {
            source: 'iranica-melville-zaryab-chobanids',
            loc: { section: 'CHOBANIDS', para: '4' }
          },
          {
            source: 'iranica-jackson-abu-said-bahador-khan',
            loc: { section: 'ABŪ SAʿĪD BAHĀDOR KHAN', para: '5' }
          }
        ]
      }
    ]
  },
  regions: ['iran'],
  roles: ['military', 'politician'],
  offices: [
    {
      title: 'Chief amir of the Ilkhanate',
      polity: 'polity:ilkhanate',
      start: {
        alts: [
          {
            value: { d: '1316' },
            cites: [
              { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '1' } }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1327-11' },
            cites: [
              { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '1' } }
            ]
          }
        ]
      },
      cites: [
        { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '1' } }
      ]
    }
  ],
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'ČOBĀN (Čūpān, Ar. Jūbān; ca. 660-727/1262-1327), eponymous founder of the Chobanid dynasty and the leading Mongol amir of the late Il-khanid period.',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '1' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q2',
          text: 'Čobān was a member of the Sūldūs tribe.',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '2' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q3',
          text: 'Čobān also participated in Ḡāzān’s three Syrian expeditions.',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '11' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        },
        {
          id: 'q4',
          text: 'The death of the senior amir, Qotloḡšāh, on the Gīlān campaign in 706/1307 paved the way for Čobān’s promotion to amīr-e olūs',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '3' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        },
        {
          id: 'q5',
          text: 'In 712/1312 Öljeitü launched an assault on Raḥba, evidently prompted by Qarasonqur, who had held out the prospect that Syria would fall easily to a Mongol invasion.',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '12' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        },
        {
          id: 'q6',
          text: 'The new sultan, Abū Saʿīd, who was a minor, confirmed Čobān in his rank as amīr al-omarāʾ, as recommended by his father',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '5' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        }
      ]
    },
    {
      kind: 'death',
      quotes: [
        {
          id: 'q7',
          text: 'Following the failure of mediation by Shaikh ʿAlāʾ-al-Dīn Semnānī, Čobān confronted Abū Saʿīd near Ray, but before battle could be joined he was abandoned by several amirs and turned in flight across the desert.',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '8' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        },
        {
          id: 'q8',
          text: 'He was executed on the orders of the amir of Herat, Ḡīāṯ-al-Dīn Kart, who had been promised the hand of Čobān’s wife Kordočīn (Kordūjīn) in return for his treachery',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '8' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q9',
          text: 'Persian sources also portray Čobān as a pious and sincere Muslim, conspicuous for his justice and good faith',
          lang: 'en',
          cite: { source: 'iranica-melville-coban', loc: { section: 'ČOBĀN', para: '14' } },
          provenance: { via: 'web', at: '2026-11-20', url: 'https://www.iranicaonline.org/articles/coban' }
        }
      ]
    }
  ]
})
