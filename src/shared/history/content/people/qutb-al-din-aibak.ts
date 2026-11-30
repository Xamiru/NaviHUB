import { definePerson } from '../../schema'

export default definePerson({
  id: 'qutb-al-din-aibak',
  names: [
    { text: 'Qutb al-Din Aybak', lang: 'en', role: 'primary' },
    {
      text: 'Qutb-ud-din Aibak',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'loc-name-authority-qutb-al-din-aibak',
          loc: { section: 'MARC fields 046 and 100' }
        }
      ]
    },
    {
      text: 'Qoṭb-al-Dīn Aybak',
      lang: 'en',
      role: 'alternative',
      cites: [
        {
          source: 'iranica-zaidi-aybak-qotb-al-din',
          loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '1' }
        }
      ]
    },
    { text: 'قطب‌الدین ایبک', lang: 'fa', role: 'native' }
  ],
  researched: '2026-11-21',
  died: {
    alts: [
      {
        value: { d: '1210-10' },
        cites: [
          {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '3' }
          }
        ]
      },
      {
        value: { d: '1210-11' },
        cites: [
          {
            source: 'loc-name-authority-qutb-al-din-aibak',
            loc: { section: 'MARC fields 046 and 100' }
          }
        ],
        heldBy: [
          { kind: 'organization', name: 'Library of Congress name authority file' }
        ]
      }
    ]
  },
  regions: ['south-asia'],
  roles: ['monarch', 'military'],
  offices: [
    {
      title: 'King of India',
      polity: 'polity:delhi-sultanate',
      start: {
        alts: [
          {
            value: { d: '1206-06-27' },
            cites: [
              {
                source: 'iranica-zaidi-aybak-qotb-al-din',
                loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '2' }
              }
            ]
          }
        ]
      },
      end: {
        alts: [
          {
            value: { d: '1210-10' },
            cites: [
              {
                source: 'iranica-zaidi-aybak-qotb-al-din',
                loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '3' }
              }
            ]
          }
        ]
      },
      cites: [
        {
          source: 'iranica-zaidi-aybak-qotb-al-din',
          loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '1' }
        },
        {
          source: 'iranica-zaidi-aybak-qotb-al-din',
          loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '2' }
        }
      ]
    }
  ],
  portrait: {
    url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Tomb_of_Qutb-ud-din_Aibak_Lahore.jpg/1280px-Tomb_of_Qutb-ud-din_Aibak_Lahore.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Tomb_of_Qutb-ud-din_Aibak_Lahore.jpg',
    credit: { creator: 'Aamir Khan Lodhi' },
    license: { id: 'cc-by-sa', version: '4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0' }
  },
  sections: [
    {
      kind: 'overview',
      quotes: [
        {
          id: 'q1',
          text: 'On Moʿezz-al-dīn’s assassination on 3 Šaʿbān 602/15 March 1206, the local governors acknowledged Aybak as the supreme ruler of India, and this was confirmed a few months later by the Ghurid court at Ḡazna',
          lang: 'en',
          cite: {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/aybak' }
        },
        {
          id: 'q2',
          text: 'Aybak was a just and liberal ruler, celebrated for his disciplined administration, orthodoxy, and munificence, qualities that have been attributed to his early training at Nīšāpūr under the supervision of Qāżī Faḵr-al-dīn.',
          lang: 'en',
          cite: {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/aybak' }
        }
      ]
    },
    {
      kind: 'early-life',
      quotes: [
        {
          id: 'q3',
          text: 'In the second half of the 6th/12th century, while still a boy, he was brought from Turkestan to Nīšāpūr and sold to Qāżī Faḵr-al-dīn ʿAbd-al-ʿAzīz Kūfī, the governor, who brought him up and provided for him the training in soldierly arts and some religious education',
          lang: 'en',
          cite: {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '1' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/aybak' }
        }
      ]
    },
    {
      kind: 'career',
      quotes: [
        {
          id: 'q4',
          text: 'The province of Punjab was still claimed by Tāj-al-dīn Yıldız of Ḡazna and Nāṣer-al-dīn Qobāča of Multan-Sindh, who were Aybak’s father-in-law and son-in-law respectively, as well as his rivals for the control of the Ghurid conquest of India. In order to check them, Aybak left Delhi for Lahore, where he reportedly proclaimed himself king on 18 Ḏu’l-qaʿda 602/27 June 1206.',
          lang: 'en',
          cite: {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '2' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/aybak' }
        },
        {
          id: 'q5',
          text: 'Aybak is credited with the construction of the first two mosques in India, the Qowwat-al-eslām mosque in Delhi in 587/1191-92 (on a temple plinth), and another one at Ajmer at about the same time (actually a converted Hindu college).',
          lang: 'en',
          cite: {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '5' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/aybak' }
        },
        {
          id: 'q6',
          text: 'He died in mid-Jomādā, 607/October, 1210, in Lahore from an accident at a polo game',
          lang: 'en',
          cite: {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '3' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/aybak' }
        }
      ]
    },
    {
      kind: 'legacy',
      quotes: [
        {
          id: 'q7',
          text: 'Aybak, like the other Turkish generals of Moʿezz-al-dīn continued to uphold Ghurid policies and traditions in India (C. E. Bosworth, The Islamic Dynasties, Edinburgh, 1967, p. 185) and contributed to the spreading of Persian language and culture on the subcontinent.',
          lang: 'en',
          cite: {
            source: 'iranica-zaidi-aybak-qotb-al-din',
            loc: { section: 'AYBAK, QOṬB-AL-DĪN', para: '8' }
          },
          provenance: { via: 'web', at: '2026-11-21', url: 'https://www.iranicaonline.org/articles/aybak' }
        }
      ]
    }
  ]
})
